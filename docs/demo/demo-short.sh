#!/usr/bin/env bash
# Demonstration courte (sortie texte) : outils, Kubernetes, Terraform, panne simulee et alertes.
cd "$(dirname "$0")/../.."
step(){ echo; echo "=================================================="; echo " $*"; echo "=================================================="; sleep 2; }
run(){ echo; echo "\$ $*"; sleep 1.5; bash -c "$*" 2>&1; sleep 3; }
echo "PROJET DEVOPS WAQT - Module DevOps - Pr. N. Assad"
echo "Groupe : Hdia Ilyass, Harchoune Abdellah, Dali Ali"; sleep 4

step "1. Outils installes"
run "git --version; docker --version; kubectl version --client | head -1; minikube version | head -1; helm version --short; terraform version | head -1; aws --version"

step "2. Conteneurs : Jenkins, SonarQube, Prometheus, Grafana"
run "sg docker -c \"docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'\" | cut -c1-100"

step "3. Cluster Kubernetes (minikube)"
run "kubectl get nodes; kubectl get pods -n waqt; kubectl get pods -n monitoring | head -8"

step "4. Terraform : l'infrastructure correspond au code"
run "terraform -chdir=infra/terraform-local plan -input=false -no-color | tail -3"

step "5. Pipeline : etapes et artefacts"
run "grep -E '^ *stage' Jenkinsfile.local; ls -lh ~/projects/waqt-builds"

step "6. Supervision : panne simulee puis alertes"
while [ ! -f /tmp/build-done ]; do sleep 3; done   # attend la fin du build Jenkins
run "kubectl -n waqt scale deployment waqt-download --replicas=0"
echo "ATTENTE-DEBUT"
echo "Attente des alertes Prometheus (environ 100 s)..."
for i in $(seq 100 -10 10); do echo "  $i s restantes"; sleep 10; done
echo "ATTENTE-FIN"
run "curl -s http://192.168.49.2:30090/api/v1/alerts | jq -r '.data.alerts[] | select(.labels.alertname|startswith(\"Waqt\")) | \"\(.state)  \(.labels.alertname)  \(.labels.severity)\"'"
run "kubectl -n waqt scale deployment waqt-download --replicas=2"
sleep 20
run "kubectl get pods -n waqt; curl -s -o /dev/null -w 'Page APK : HTTP %{http_code}\n' http://192.168.49.2:30081"

step "7. Code et livrables dans Git"
run "git log --oneline | head -5; ls docs"
echo; echo "FIN DE LA DEMONSTRATION"; sleep 5
echo "TERMINE"
