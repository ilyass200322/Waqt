#!/usr/bin/env bash
# Creates random passwords for Grafana, SonarQube's database and the Jenkins admin. Safe to re-run.
set -euo pipefail
rand() { openssl rand -base64 24 | tr -d '/+=' ; }
make() { local ns=$1 name=$2; shift 2
  kubectl -n "$ns" get secret "$name" >/dev/null 2>&1 || kubectl -n "$ns" create secret generic "$name" "$@"; }
make monitoring grafana-admin        --from-literal=admin-user=admin --from-literal=admin-password="$(rand)"
make sonarqube  sonarqube-db         --from-literal=password="$(rand)"
make sonarqube  sonarqube-monitoring --from-literal=passcode="$(rand)"
make jenkins    jenkins-admin        --from-literal=username=admin --from-literal=password="$(rand)"
