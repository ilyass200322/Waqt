# Guard rails for the application namespace.
data "kubernetes_namespace_v1" "app" {
  metadata { name = var.app_namespace }
}

resource "kubernetes_resource_quota_v1" "app" {
  metadata {
    name      = "waqt-quota"
    namespace = data.kubernetes_namespace_v1.app.metadata[0].name
  }
  spec {
    hard = {
      "pods"            = "10"
      "requests.cpu"    = "1"
      "requests.memory" = "1Gi"
      "limits.cpu"      = "2"
      "limits.memory"   = "2Gi"
    }
  }
}

resource "kubernetes_limit_range_v1" "app" {
  metadata {
    name      = "waqt-defaults"
    namespace = data.kubernetes_namespace_v1.app.metadata[0].name
  }
  spec {
    limit {
      type            = "Container"
      default         = { cpu = "200m", memory = "128Mi" }
      default_request = { cpu = "20m", memory = "32Mi" }
    }
  }
}
