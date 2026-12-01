resource "kubernetes_namespace_v1" "monitoring" {
  metadata {
    name   = "monitoring"
    labels = { "managed-by" = "terraform" }
  }
}

resource "random_password" "grafana" {
  length  = 20
  special = false
}

resource "kubernetes_secret_v1" "grafana_admin" {
  metadata {
    name      = "grafana-admin"
    namespace = kubernetes_namespace_v1.monitoring.metadata[0].name
  }
  data = {
    "admin-user"     = "admin"
    "admin-password" = random_password.grafana.result
  }
}

# Prometheus, Alertmanager, Grafana, node-exporter and kube-state-metrics.
resource "helm_release" "monitoring" {
  name       = "monitoring"
  repository = "https://prometheus-community.github.io/helm-charts"
  chart      = "kube-prometheus-stack"
  version    = var.monitoring_chart_version
  namespace  = kubernetes_namespace_v1.monitoring.metadata[0].name
  values     = [file("${path.module}/monitoring-values.yaml")]
  timeout    = 900
  depends_on = [kubernetes_secret_v1.grafana_admin]
}

# Probes the download page from inside the cluster.
resource "helm_release" "blackbox" {
  name       = "blackbox"
  repository = "https://prometheus-community.github.io/helm-charts"
  chart      = "prometheus-blackbox-exporter"
  version    = var.blackbox_chart_version
  namespace  = kubernetes_namespace_v1.monitoring.metadata[0].name
  timeout    = 600
  depends_on = [helm_release.monitoring] # needs the ServiceMonitor definitions

  values = [yamlencode({
    resources = { requests = { cpu = "10m", memory = "32Mi" }, limits = { memory = "128Mi" } }
    serviceMonitor = {
      enabled = true
      defaults = {
        interval      = "15s"
        scrapeTimeout = "10s"
        labels        = { release = "monitoring" }
      }
      targets = [{ name = "waqt-download", url = "http://waqt-download.${var.app_namespace}.svc.cluster.local/healthz" }]
    }
  })]
}

resource "kubernetes_config_map_v1" "dashboard" {
  metadata {
    name      = "waqt-dashboard"
    namespace = kubernetes_namespace_v1.monitoring.metadata[0].name
    labels    = { grafana_dashboard = "1" }
  }
  data = { "waqt-app.json" = file("${path.module}/dashboards/waqt-app.json") }
}
