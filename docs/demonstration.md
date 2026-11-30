# Scénario de démonstration (≈ 10 minutes)

## Avant la soutenance
1. Démarrer la VM, se connecter, attendre 3 minutes.
2. Vérifier (puis, en cas d'échec, lancer `bash ~/devops-setup/devops-stack/up.sh`) :
```bash
systemctl --user status devops-stack
```
3. Lancer un build complet la veille (**Build Now**) pour remplir les caches.
4. Se connecter à Jenkins, SonarQube et Grafana dans le navigateur.

## Déroulé
| Min | Action | À montrer |
|---|---|---|
| 0-1 | https://github.com/ilyass200322/Waqt/tree/devops | `Jenkinsfile.local`, `deploy/`, `infra/` |
| 1-2 | http://localhost:8080 → waqt-android-local → **Build Now** | Étapes du pipeline |
| 2-4 | Console du build | Tests (7/7) |
| 4-5 | http://localhost:9000 → projet *waqt-android* | Quality Gate, rapport |
| 5-6 | Artefacts du dernier build réussi | APK et AAB |
| 6-7 | http://192.168.49.2:30081 | Page déployée, numéro de build, téléchargement |
| 7-8 | `kubectl get pods -n waqt` | 2 réplicas |
| 8-9 | http://localhost:3000 → DevOps → *Waqt - Plateforme DevOps* | Supervision |
| 9-10 | `infra/terraform`, `infra/helm`, `DEVOPS.md` | Architecture AWS (non déployée) |

Idée : supprimer un pod (`kubectl delete pod -n waqt <nom>`) et montrer que Kubernetes le recrée.

## Secours
APK et AAB déjà compilés : `~/projects/waqt-builds/`
