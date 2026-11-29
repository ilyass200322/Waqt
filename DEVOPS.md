# Waqt — commandes DevOps (à exécuter dans l'ordre, depuis `~/projects/waqt`)

Backend : aucun dans ce projet (API simulée), donc pas de Dockerfile backend.
Coût AWS tant que l'infra existe : environ 0,55 $/h (≈ 400 $/mois). Détruire après usage (étape 11).

Prérequis : nouvelle session Ubuntu (accès docker), compte AWS, dépôt Git vide (GitHub), organisation + projet Sentry (optionnel).

## 1. Dépôt Git
```bash
cd ~/projects/waqt
git init -b main
git add -A
git commit -m "Pipeline DevOps"
git remote add origin https://github.com/UTILISATEUR/waqt.git
git push -u origin main
```

## 2. Infrastructure AWS
```bash
aws configure
echo "api_allowed_cidrs = [\"$(curl -s https://checkip.amazonaws.com)/32\"]" > infra/terraform/terraform.tfvars
terraform -chdir=infra/terraform init
terraform -chdir=infra/terraform apply
aws eks update-kubeconfig --region "$(terraform -chdir=infra/terraform output -raw region)" --name "$(terraform -chdir=infra/terraform output -raw cluster_name)"
```

## 3. Image de l'agent Jenkins (accepte la licence Android SDK)
```bash
export ECR=$(terraform -chdir=infra/terraform output -raw ecr_repository_url)
aws ecr get-login-password --region "$(terraform -chdir=infra/terraform output -raw region)" | docker login --username AWS --password-stdin "${ECR%%/*}"
docker build --build-arg ACCEPT_ANDROID_LICENSES=yes -t "$ECR:latest" infra/docker/jenkins-agent
docker push "$ECR:latest"
```

## 4. Base Kubernetes et secrets
```bash
kubectl apply -f infra/k8s/base.yaml
scripts/bootstrap-secrets.sh
kubectl apply -f infra/k8s/postgres.yaml
```

## 5. Monitoring et SonarQube
```bash
helm repo add jenkins https://charts.jenkins.io
helm repo add sonarqube https://SonarSource.github.io/helm-chart-sonarqube
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm upgrade --install monitoring prometheus-community/kube-prometheus-stack --version 94.2.2 -n monitoring -f infra/helm/monitoring-values.yaml --wait --timeout 10m
helm upgrade --install sonarqube sonarqube/sonarqube --version 2026.5.1008 -n sonarqube -f infra/helm/sonarqube-values.yaml --wait --timeout 15m
```

## 6. Token SonarQube
Dans un terminal séparé (à laisser ouvert) :
```bash
kubectl -n sonarqube port-forward svc/sonarqube-sonarqube 19000:9000
```
http://localhost:19000 → `admin`/`admin` → nouveau mot de passe → My Account → Security → **Global Analysis Token**.

## 7. Clé de signature Android (à sauvegarder)
```bash
keytool -genkeypair -v -keystore ~/waqt-upload.keystore -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

## 8. Jenkins
```bash
scripts/jenkins-secrets.sh ~/waqt-upload.keystore
GIT_REPO_URL=https://github.com/UTILISATEUR/waqt.git SENTRY_ORG=none SENTRY_PROJECT=none scripts/deploy-jenkins.sh
kubectl -n jenkins get secret jenkins-admin -o jsonpath='{.data.password}' | base64 -d; echo
```
Terminal séparé :
```bash
kubectl -n jenkins port-forward svc/jenkins 18080:8080
```
http://localhost:18080 → `admin` → job **waqt-android** → **Build Now**.

## 9. Grafana
```bash
kubectl -n monitoring get secret grafana-admin -o jsonpath='{.data.admin-password}' | base64 -d; echo
```
Terminal séparé, puis http://localhost:13000 :
```bash
kubectl -n monitoring port-forward svc/monitoring-grafana 13000:80
```

## 10. Récupérer l'APK / AAB
```bash
aws s3 ls "s3://$(terraform -chdir=infra/terraform output -raw builds_bucket)/android/" --recursive
```

## 11. Tout détruire
```bash
helm uninstall jenkins -n jenkins
helm uninstall sonarqube -n sonarqube
helm uninstall monitoring -n monitoring
kubectl delete -f infra/k8s/postgres.yaml
kubectl delete pvc --all -n jenkins
kubectl delete pvc --all -n sonarqube
kubectl delete pvc --all -n monitoring
terraform -chdir=infra/terraform apply -var allow_destroy=true
terraform -chdir=infra/terraform destroy -var allow_destroy=true
kubectl config use-context minikube
```
