data "aws_availability_zones" "available" {
  state = "available"
  filter {
    name   = "opt-in-status"
    values = ["opt-in-not-required"]
  }
}

data "aws_caller_identity" "current" {}

locals {
  cluster_name = "${var.project}-eks"
  role_prefix  = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:role"
}

# Public subnets only: no NAT gateway, to save lab credit. Nodes accept no inbound traffic from the internet
# (only the security group that EKS manages for the cluster is attached).
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.21"

  name = "${var.project}-vpc"
  cidr = "10.0.0.0/16"

  # us-east-1e does not support EKS; the first two zones do.
  azs                     = slice(data.aws_availability_zones.available.names, 0, 2)
  public_subnets          = ["10.0.1.0/24", "10.0.2.0/24"]
  map_public_ip_on_launch = true
  enable_nat_gateway      = false

  public_subnet_tags = { "kubernetes.io/role/elb" = 1 }
}

resource "aws_eks_cluster" "this" {
  name     = local.cluster_name
  version  = var.kubernetes_version
  role_arn = "${local.role_prefix}/${var.cluster_role_name}"

  vpc_config {
    subnet_ids              = module.vpc.public_subnets
    endpoint_private_access = true
    endpoint_public_access  = true
    public_access_cidrs     = var.api_allowed_cidrs
  }

  access_config {
    authentication_mode                         = "API_AND_CONFIG_MAP"
    bootstrap_cluster_creator_admin_permissions = true
  }

  upgrade_policy {
    support_type = "STANDARD" # avoids the extended-support surcharge
  }
}

resource "aws_launch_template" "node" {
  name_prefix = "${var.project}-node-"

  block_device_mappings {
    device_name = "/dev/xvda"
    ebs {
      volume_size           = 50
      volume_type           = "gp3"
      encrypted             = true
      delete_on_termination = true
    }
  }

  # Without IRSA, pods (EBS driver, Jenkins agents) use the node role through instance metadata: 2 hops.
  metadata_options {
    http_endpoint               = "enabled"
    http_tokens                 = "required"
    http_put_response_hop_limit = 2
  }
}

resource "aws_eks_node_group" "default" {
  cluster_name    = aws_eks_cluster.this.name
  node_group_name = "default"
  node_role_arn   = "${local.role_prefix}/${var.node_role_name}"
  subnet_ids      = module.vpc.public_subnets
  ami_type        = "AL2023_x86_64_STANDARD"
  instance_types  = [var.node_instance_type]

  launch_template {
    id      = aws_launch_template.node.id
    version = aws_launch_template.node.latest_version
  }

  scaling_config {
    desired_size = var.node_count
    min_size     = 1
    max_size     = var.node_count
  }

  depends_on = [module.vpc]
}

resource "aws_eks_addon" "ebs_csi" {
  cluster_name = aws_eks_cluster.this.name
  addon_name   = "aws-ebs-csi-driver"
  depends_on   = [aws_eks_node_group.default]
}

resource "aws_ecr_repository" "agent" {
  name                 = "${var.project}/jenkins-android-agent"
  image_tag_mutability = "MUTABLE"
  force_delete         = var.allow_destroy

  image_scanning_configuration { scan_on_push = true }
}

resource "aws_s3_bucket" "builds" {
  bucket        = "${var.project}-builds-${data.aws_caller_identity.current.account_id}"
  force_destroy = var.allow_destroy
}

resource "aws_s3_bucket_public_access_block" "builds" {
  bucket                  = aws_s3_bucket.builds.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "builds" {
  bucket = aws_s3_bucket.builds.id
  rule {
    apply_server_side_encryption_by_default { sse_algorithm = "AES256" }
  }
}
