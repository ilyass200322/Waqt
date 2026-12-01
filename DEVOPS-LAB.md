# Waqt sur AWS Academy Learner Lab

Coût estimé tant que l'infrastructure existe : environ 0,40 $/h (cluster EKS + 3 × t3.large + disques).
**Détruire après chaque séance** (étape 9). Fermer la session du lab n'arrête pas tous les coûts.

## 1. Identifiants (à chaque séance, ils expirent)
Page du lab → **Start Lab** → **AWS Details** → AWS CLI **Show**, puis coller le bloc dans le fichier :
```bash
mkdir -p ~/.aws && nano ~/.aws/credentials && chmod 600 ~/.aws/credentials
```

## 2. Vérifier le lab
```bash
cd ~/projects/waqt
scripts/lab-check.sh
```
Si les rôles `cluster:yes` / `nodes:yes` ne sont pas `LabRole`, indiquez leurs noms dans `terraform.tfvars`
(`cluster_role_name`, `node_role_name`). Si EKS n'est pas disponible, s'arrêter ici.

## 3. Terraform
```bash
echo "api_allowed_cidrs = [\"$(curl -s https://checkip.amazonaws.com)/32\"]" > infra/terraform-lab/terraform.tfvars
terraform -chdir=infra/terraform-lab init
terraform -chdir=infra/terraform-lab plan -out=lab.tfplan
terraform -chdir=infra/terraform-lab apply lab.tfplan
aws eks update-kubeconfig --region us-east-1 --name waqt-eks
kubectl get nodes
```

## 4. Image de l'agent Jenkins
```bash
export ECR=$(terraform -chdir=infra/terraform-lab output -raw ecr_repository_url)
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin "${ECR%%/*}"
docker build --build-arg ACCEPT_ANDROID_LICENSES=yes -t "$ECR:latest" infra/docker/jenkins-agent
docker push "$ECR:latest"
```

## 5 à 8. Kubernetes, monitoring, SonarQube, Jenkins
Suivre les étapes 4 à 9 de [DEVOPS.md](DEVOPS.md). Une seule différence à l'étape Jenkins :
```bash
TF_DIR=infra/terraform-lab GIT_REPO_URL=https://github.com/ilyass200322/Waqt.git SENTRY_ORG=none SENTRY_PROJECT=none scripts/deploy-jenkins.sh
```
Le dépôt est public : au prompt « Git access token », saisir un token en lecture seule.
Dans Jenkins, le job doit suivre la branche `devops`.

## 9. Tout détruire (obligatoire en fin de séance)
```bash
helm uninstall jenkins -n jenkins
helm uninstall sonarqube -n sonarqube
helm uninstall monitoring -n monitoring
kubectl delete -f infra/k8s/postgres.yaml
kubectl delete pvc --all -n jenkins
kubectl delete pvc --all -n sonarqube
kubectl delete pvc --all -n monitoring
terraform -chdir=infra/terraform-lab apply -var allow_destroy=true
terraform -chdir=infra/terraform-lab destroy -var allow_destroy=true
kubectl config use-context minikube
```
Vérifier ensuite dans la console qu'il ne reste ni instance EC2 ni volume EBS.

## Sans compte AWS : simulation locale (gratuite)
Applique puis détruit le Terraform du lab sur un AWS simulé (Moto) dans un conteneur Docker :
```bash
cd ~/projects/waqt
scripts/terraform-simulation.sh
```
Résultat du 01/12/2026 : 18 ressources créées puis détruites. L'add-on EKS `aws-ebs-csi-driver` est ignoré
(non pris en charge par le simulateur). Aucune ressource réelle : aucun serveur ni cluster Kubernetes n'est lancé.
