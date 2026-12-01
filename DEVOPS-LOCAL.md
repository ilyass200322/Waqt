# Infrastructure locale : Terraform + minikube + supervision

Gratuit, sans compte cloud. Terraform gère (`infra/terraform-local`) :
- quotas et valeurs par défaut de l'espace `waqt` ;
- l'espace `monitoring` : Prometheus, Alertmanager, Grafana, node-exporter, kube-state-metrics (Helm) ;
- la sonde HTTP de la page de téléchargement, 3 alertes et le tableau de bord Grafana.

L'espace `waqt` et les droits de Jenkins sont créés par `~/devops-setup/devops-stack/up.sh` ;
l'application est déployée par le pipeline.

## Commandes
```bash
cd ~/projects/waqt
terraform -chdir=infra/terraform-local init
terraform -chdir=infra/terraform-local apply
```

| Interface | Adresse |
|---|---|
| Page de téléchargement | http://192.168.49.2:30081 |
| Grafana (*Waqt - Application sur Kubernetes*) | http://192.168.49.2:30030 |
| Prometheus (alertes) | http://192.168.49.2:30090/alerts |
| Alertmanager | http://192.168.49.2:30093 |

Mot de passe Grafana (utilisateur `admin`) :
```bash
terraform -chdir=infra/terraform-local output -raw grafana_admin_password; echo
```

## Démonstration d'une panne (≈ 3 minutes)
```bash
kubectl -n waqt scale deployment waqt-download --replicas=0
```
Après environ 90 secondes, deux alertes passent à *firing*. Rétablir :
```bash
kubectl -n waqt scale deployment waqt-download --replicas=2
```
Testé le 01/12/2026 : alertes déclenchées puis résolues.

## Limites
- Un seul nœud ; l'historique Prometheus est perdu si son pod est recréé.
- Aucune notification externe configurée dans Alertmanager.
- L'état Terraform (`terraform.tfstate`) est local et contient le mot de passe Grafana : ne pas le partager.

## Suppression
```bash
terraform -chdir=infra/terraform-local destroy
```
