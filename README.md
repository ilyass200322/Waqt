# Waqt Al Khayr : projet DevOps

Module **DevOps** — encadrant : **Pr. N. Assad** — groupe : Hdia Ilyass, Harchoune Abdellah, Dali Ali.

Application mobile React Native / Expo (Waqt Al Khayr) livrée avec une chaîne DevOps complète, gratuite et exécutable en local :
Git, Jenkins, SonarQube, Docker, Kubernetes (minikube), Terraform, Prometheus/Grafana, Sentry (optionnel). Une variante AWS (EKS, ECR, S3) est fournie, validée et simulée avec Moto mais **non déployée** (pas de compte AWS payant).

## Livrables

| Livrable | Où le trouver |
|---|---|
| Code de l'application | `src/`, `App.tsx`, `__tests__/` |
| Pipeline CI/CD | `Jenkinsfile.local` (local), `Jenkinsfile` (AWS) |
| Infrastructure Terraform | `infra/terraform-local` (minikube), `infra/terraform-lab` (AWS Learner Lab), `infra/terraform` (AWS) |
| Docker / Kubernetes / Helm | `infra/docker/jenkins-agent/`, `deploy/`, `infra/helm/`, `infra/k8s/` |
| Supervision | `infra/terraform-local` (Prometheus, Alertmanager, Grafana, alertes), `devops-stack/` |
| **Rapport technique** | [`docs/rapport-technique.docx`](docs/rapport-technique.docx) (PDF : `docs/rapport-technique.pdf`) |
| **Présentation du projet** | [`docs/presentation.pptx`](docs/presentation.pptx) |
| **Présentation de 10 minutes** (notes à dire dans le volet Notes) | [`docs/presentation-10min.pptx`](docs/presentation-10min.pptx) |
| **Présentation Scrum** | [`docs/presentation-scrum.pptx`](docs/presentation-scrum.pptx) |
| **Démonstration** (script) | [`docs/demonstration.md`](docs/demonstration.md) |
| **Démonstration** (vidéo, 3 min 25) | [`docs/demo/demo-devops-waqt.mp4`](docs/demo/demo-devops-waqt.mp4) : outils, Kubernetes, Terraform, build Jenkins, SonarQube, Grafana, panne et alertes |

## Documentation technique
- [`DEVOPS.md`](DEVOPS.md) : architecture et mise en place.
- [`DEVOPS-LOCAL.md`](DEVOPS-LOCAL.md) : Terraform + minikube + supervision (gratuit).
- [`DEVOPS-LAB.md`](DEVOPS-LAB.md) : variante AWS Academy Learner Lab.

## Pipeline (`Jenkinsfile.local`)
Checkout Git → tests Jest (7/7) → analyse SonarQube avec Quality Gate → build Android (APK + AAB) → archivage → déploiement sur Kubernetes.

## Lancer l'environnement
```bash
bash 02-install-tools.sh        # Docker, kubectl, minikube, Helm, Terraform, AWS CLI
bash devops-stack/up.sh         # Jenkins, SonarQube, Prometheus, Grafana, minikube
terraform -chdir=infra/terraform-local init && terraform -chdir=infra/terraform-local apply
```

| Service | Adresse |
|---|---|
| Jenkins | http://localhost:8080 |
| SonarQube | http://localhost:9000 |
| Prometheus (Compose) | http://localhost:9091 |
| Grafana (Kubernetes) | http://192.168.49.2:30030 |
| Page de téléchargement de l'APK | http://192.168.49.2:30081 |

Les mots de passe ne sont pas dans le dépôt : ils sont générés à l'installation (`scripts/bootstrap-secrets.sh`).

## Scrum
Le projet est organisé en 4 sprints (backlog de 22 user stories, 91 points, 76 réalisés). Reconstitution a posteriori : dates tirées de l'historique Git, points estimés après coup. Détails : chapitre 2 du rapport et `docs/presentation-scrum.pptx`.
