# Scénario de démonstration (≈ 10 minutes)

## Avant la soutenance
1. Démarrer la VM, se connecter, attendre 3 minutes.
2. Vérifier :
```bash
systemctl --user status devops-stack
```
3. Lancer un build complet la veille pour remplir les caches.
4. Se connecter à Jenkins, SonarQube et Grafana dans le navigateur.

## Déroulé
| Min | Action | À montrer |
|---|---|---|
| 0-1 | Présenter le projet | `Jenkinsfile.local`, `infra/` |
| 1-2 | http://localhost:8080 → waqt-android-local → **Build Now** | Étapes du pipeline |
| 2-4 | Console du build | Tests (7/7) |
| 4-5 | http://localhost:9000 → projet *waqt-android* | Quality Gate, rapport |
| 5-6 | Artefacts du dernier build réussi | APK et AAB |
| 6-8 | http://localhost:3000 (Grafana) et http://localhost:9091/targets | Cibles supervisées |
| 8-10 | `infra/terraform`, `infra/helm`, `DEVOPS.md` | Architecture AWS (non déployée) |

Grafana : la source Prometheus est configurée ; aucun tableau de bord n'est préinstallé.
Pour en ajouter un : Dashboards → New → Import → ID `1860` (Node Exporter Full).

## Secours
APK et AAB déjà compilés : `~/projects/waqt-builds/`
