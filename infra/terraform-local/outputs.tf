output "grafana_url" { value = "http://192.168.49.2:30030" }
output "prometheus_url" { value = "http://192.168.49.2:30090" }
output "alertmanager_url" { value = "http://192.168.49.2:30093" }
output "grafana_admin_password" {
  value     = random_password.grafana.result
  sensitive = true
}
