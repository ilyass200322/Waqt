output "region" { value = var.region }
output "cluster_name" { value = aws_eks_cluster.this.name }
output "ecr_repository_url" { value = aws_ecr_repository.agent.repository_url }
output "builds_bucket" { value = aws_s3_bucket.builds.bucket }
output "jenkins_agent_role_arn" { value = "" } # no IRSA in Learner Lab: agents use the node role
