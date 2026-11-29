output "region" { value = var.region }
output "cluster_name" { value = module.eks.cluster_name }
output "ecr_repository_url" { value = aws_ecr_repository.agent.repository_url }
output "builds_bucket" { value = aws_s3_bucket.builds.bucket }
output "jenkins_agent_role_arn" { value = module.jenkins_agent_irsa.iam_role_arn }
