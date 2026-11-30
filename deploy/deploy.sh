#!/usr/bin/env bash
# Usage: deploy/deploy.sh <apk> <build-number>   (run where docker and kubectl are available)
set -euo pipefail
APK=${1:?apk path}; BUILD=${2:?build number}
cd "$(dirname "$0")"
IMAGE="waqt-download:$BUILD"
CTX=$(mktemp -d); trap 'rm -rf "$CTX"' EXIT
cp download/Dockerfile download/default.conf "$CTX/"
sed "s/BUILD_PLACEHOLDER/$BUILD/" download/index.html > "$CTX/index.html"
cp "$OLDPWD/$APK" "$CTX/waqt.apk"
chmod 644 "$CTX"/*
docker build -q -t "$IMAGE" "$CTX"
docker save "$IMAGE" | docker exec -i minikube ctr -n k8s.io images import -
sed "s#IMAGE_PLACEHOLDER#docker.io/library/$IMAGE#" k8s.yaml | kubectl -n waqt apply -f -
if ! kubectl -n waqt rollout status deployment/waqt-download --timeout=120s; then
  echo "Deployment failed, rolling back"
  kubectl -n waqt rollout undo deployment/waqt-download || true
  exit 1
fi
# Smoke test through the Kubernetes API.
kubectl get --raw /api/v1/namespaces/waqt/services/waqt-download:80/proxy/healthz | grep -q ok
echo "Download page: http://$(docker inspect -f '{{(index .NetworkSettings.Networks "minikube").IPAddress}}' minikube):30081"
docker rmi "$IMAGE" >/dev/null || true
