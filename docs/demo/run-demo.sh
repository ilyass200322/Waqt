#!/usr/bin/env bash
# Demonstration automatique : montre l'environnement DevOps en fonctionnement.
cd "$(dirname "$0")/../.."
step(){ echo; printf '\033[1;36m=== %s ===\033[0m\n' "$*"; sleep 2; }
run(){ printf '\033[1;33m$ %s\033[0m\n' "$*"; sleep 1; bash -c "$*"; sleep 3; }
D(){ sg docker -c "$*"; }
clear
printf '\033[1;32mProjet DevOps Waqt : demonstration\033[0m\nModule DevOps - Pr. N. Assad\nGroupe : Hdia Ilyass, Harchoune Abdellah, Dali Ali\n'; sleep 4

step "1. Outils installes"
run "git --version; docker --version; kubectl version --client | head -1; minikube version | head -1; helm version --short; terraform version | head -1; aws --version"

step "2. Conteneurs : Jenkins, SonarQube, Prometheus, Grafana"
run "sg docker -c \"docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'\" | cut -c1-110"

step "3. Cluster Kubernetes (minikube)"
run "kubectl get nodes; kubectl get pods -n waqt; kubectl get pods -n monitoring"

step "4. Services accessibles (code HTTP)"
run 'for u in "Jenkins http://localhost:8080/login" "SonarQube http://localhost:9000/api/system/status" "Prometheus http://localhost:9091/-/ready" "Grafana http://192.168.49.2:30030/login" "Page APK http://192.168.49.2:30081"; do set -- $u; printf "%-12s %s\n" $1 $(curl -s -o /dev/null -m 6 -w %{http_code} $2); done'

step "5. Terraform : l'infrastructure correspond au code"
run "terraform -chdir=infra/terraform-local plan -input=false -no-color | tail -3"

step "6. Pipeline : dernier build et artefacts"
run "ls -lh ~/projects/waqt-builds; grep -E '^ *stage' Jenkinsfile.local"

step "7. Supervision : panne simulee puis alertes"
run "kubectl -n waqt scale deployment waqt-download --replicas=0"
echo "Attente des alertes Prometheus (environ 100 s)..."
for i in $(seq 100 -10 0); do printf '\r  %3ds restantes ' $i; sleep 10; done; echo
run "curl -s http://192.168.49.2:30090/api/v1/alerts | jq -r '.data.alerts[] | select(.labels.alertname|startswith(\"Waqt\")) | \"\(.state)  \(.labels.alertname)  \(.labels.severity)\"'"
run "kubectl -n waqt scale deployment waqt-download --replicas=2"
sleep 25
run "kubectl get pods -n waqt; curl -s -o /dev/null -w 'Page APK : HTTP %{http_code}\n' http://192.168.49.2:30081"

step "8. Code et livrables dans Git"
run "git log --oneline | head -6; ls docs"
printf '\n\033[1;32mFin de la demonstration terminal. Suite : interfaces web.\033[0m\n'; sleep 5
