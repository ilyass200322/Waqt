#!/usr/bin/env bash
# TF_DIR=infra/terraform-lab selects the AWS Academy Learner Lab variant.
# Usage: GIT_REPO_URL=https://github.com/<user>/<repo>.git SENTRY_ORG=<org> SENTRY_PROJECT=<project> scripts/deploy-jenkins.sh
set -euo pipefail
cd "$(dirname "$0")/.."
: "${GIT_REPO_URL:?set GIT_REPO_URL}"
TF_DIR=${TF_DIR:-infra/terraform}
tf() { terraform -chdir="$TF_DIR" output -raw "$1"; }
EXTRA=()
[ "$TF_DIR" = infra/terraform-lab ] && EXTRA+=(-f infra/helm/jenkins-values-lab.yaml)
ROLE=$(tf jenkins_agent_role_arn)
[ -n "$ROLE" ] && EXTRA+=(--set-string "serviceAccountAgent.annotations.eks\.amazonaws\.com/role-arn=$ROLE")
helm upgrade --install jenkins jenkins/jenkins -n jenkins -f infra/helm/jenkins-values.yaml \
  --set-string "controller.containerEnv[0].name=GIT_REPO_URL" \
  --set-string "controller.containerEnv[0].value=$GIT_REPO_URL" \
  --set-string "agent.image.repository=$(tf ecr_repository_url)" \
  --set-string "agent.image.tag=latest" \
  --set-string "agent.envVars[0].name=AWS_REGION"      --set-string "agent.envVars[0].value=$(tf region)" \
  --set-string "agent.envVars[1].name=S3_BUCKET"       --set-string "agent.envVars[1].value=$(tf builds_bucket)" \
  --set-string "agent.envVars[2].name=SENTRY_ORG"      --set-string "agent.envVars[2].value=${SENTRY_ORG:-none}" \
  --set-string "agent.envVars[3].name=SENTRY_PROJECT"  --set-string "agent.envVars[3].value=${SENTRY_PROJECT:-none}" \
  "${EXTRA[@]}" \
  --wait --timeout 10m
# Restart so that updated secrets are re-read.
kubectl -n jenkins rollout restart statefulset/jenkins
kubectl -n jenkins rollout status statefulset/jenkins --timeout=10m
