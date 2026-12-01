# Variant for AWS Academy Learner Lab: no IAM resources are created, the lab roles are reused.
variable "region" {
  type    = string
  default = "us-east-1"
  validation {
    condition     = contains(["us-east-1", "us-west-2"], var.region)
    error_message = "Learner Lab only allows us-east-1 and us-west-2."
  }
}

variable "project" {
  type    = string
  default = "waqt"
}

variable "kubernetes_version" {
  type    = string
  default = "1.35"
}

variable "cluster_role_name" {
  description = "Existing role for the EKS control plane. Some labs provide a dedicated *LabEksClusterRole*."
  type        = string
  default     = "LabRole"
}

variable "node_role_name" {
  description = "Existing role for the worker nodes. Some labs provide a dedicated *LabEksNodeRole*."
  type        = string
  default     = "LabRole"
}

variable "node_instance_type" {
  type    = string
  default = "t3.large"
  validation {
    condition     = can(regex("\\.(nano|micro|small|medium|large)$", var.node_instance_type))
    error_message = "Learner Lab allows instance sizes up to large."
  }
}

variable "node_count" {
  type    = number
  default = 3
  validation {
    condition     = var.node_count >= 1 && var.node_count <= 4
    error_message = "Keep between 1 and 4 nodes to protect the lab budget."
  }
}

variable "api_allowed_cidrs" {
  description = "CIDRs allowed to reach the EKS API, e.g. [\"203.0.113.10/32\"]"
  type        = list(string)
}

variable "allow_destroy" {
  description = "Set to true before terraform destroy to delete the bucket and registry with their content"
  type        = bool
  default     = false
}
