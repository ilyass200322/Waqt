# Scénario de démonstration (≈ 10 minutes)

## Avant la soutenance
1. Démarrer la VM, se connecter, attendre 5 minutes.
2. Vérifier (en cas d'échec : `bash ~/devops-setup/devops-stack/up.sh`) :
```bash
systemctl --user status devops-stack
kubectl get pods -A
```
3. Lancer un build complet la veille (**Build Now**) pour remplir les caches.
4. Se connecter à Jenkins, SonarQube et Grafana (http://192.168.49.2:30030). Mot de passe Grafana :
```bash
bash ~/devops-setup/show-grafana-password.sh
```
5. Dans Grafana, ouvrir *Waqt - Application sur Kubernetes*, période **Last 15 minutes**.

## Déroulé
| Min | Action | À montrer |
|---|---|---|
| 0 | Présenter l'organisation Scrum (`docs/presentation-scrum.pptx`) | backlog, sprints, burndown |
| 0-1 | https://github.com/ilyass200322/Waqt/tree/devops | `Jenkinsfile.local`, `deploy/`, `infra/` |
| 1-2 | http://localhost:8080 → waqt-android-local → **Build Now** | Étapes du pipeline |
| 2-3 | Console du build | Tests (7/7) |
| 3-4 | http://localhost:9000 → projet *waqt-android* | Quality Gate |
| 4-5 | Artefacts du dernier build réussi, puis http://192.168.49.2:30081 | APK, page déployée |
| 5-6 | `terraform -chdir=infra/terraform-local plan` | Aucun écart : l'infrastructure correspond au code |
| 6-9 | Panne simulée (ci-dessous) | Tableau de bord, alertes |
| 9-10 | `infra/terraform-lab`, `DEVOPS-LAB.md` | AWS : validé et simulé, non déployé |

## Panne simulée
```bash
kubectl -n waqt scale deployment waqt-download --replicas=0
```
Montrer le tableau de bord, puis après ≈ 90 s http://192.168.49.2:30090/alerts (2 alertes *firing*). Rétablir :
```bash
kubectl -n waqt scale deployment waqt-download --replicas=2
```

## Secours
- APK et AAB déjà compilés : `~/projects/waqt-builds/`
- Simulation AWS (à lancer à l'avance, elle télécharge peut-être des fichiers) : `scripts/terraform-simulation.sh`
