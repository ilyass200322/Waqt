variable "region" {
  type    = string
  default = "eu-west-3"
}

variable "project" {
  type    = string
  default = "waqt"
}

variable "kubernetes_version" {
  type    = string
  default = "1.35"
}

variable "node_instance_type" {
  type    = string
  default = "t3.xlarge" # 4 vCPU / 16 GiB: Android builds + SonarQube
}

variable "node_count" {
  type    = number
  default = 2
}

variable "api_allowed_cidrs" {
  description = "CIDRs allowed to reach the public EKS API endpoint, e.g. [\"203.0.113.10/32\"]"
  type        = list(string)
}

variable "allow_destroy" {
  description = "Set to true before terraform destroy to delete the bucket and registry with their content"
  type        = bool
  default     = false
}
