variable "kube_context" {
  type    = string
  default = "minikube"
}

variable "app_namespace" {
  description = "Namespace of the download page (created by the Jenkins connection script)"
  type        = string
  default     = "waqt"
}

variable "monitoring_chart_version" {
  type    = string
  default = "94.2.2"
}

variable "blackbox_chart_version" {
  type    = string
  default = "12.0.0"
}
