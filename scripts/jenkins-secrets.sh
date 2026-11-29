#!/usr/bin/env bash
# Stores the CI credentials in the cluster. Values are typed at hidden prompts and never written to the repo.
# Usage: scripts/jenkins-secrets.sh /path/to/upload.keystore
set -euo pipefail
KEYSTORE=${1:?usage: $0 /path/to/upload.keystore}
ask() { local v; read -rsp "$1: " v; echo >&2; printf '%s' "${v:-${2:-}}"; }
SONAR=$(ask "SonarQube token");                    : "${SONAR:?required}"
GIT=$(ask "Git access token (read repo)");         : "${GIT:?required}"
KSPASS=$(ask "Keystore password");                 : "${KSPASS:?required}"
DSN=$(ask "Sentry DSN (Enter to skip)" none)
SAUTH=$(ask "Sentry auth token (Enter to skip)" none)
MAPS=$(ask "Google Maps API key (Enter to skip)" none)
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT; umask 077
printf '%s' "$SONAR"  > "$TMP/sonar-token"
printf '%s' "$GIT"    > "$TMP/git-token"
printf '%s' "$KSPASS" > "$TMP/keystore-password"
printf '%s' "$DSN"    > "$TMP/sentry-dsn"
printf '%s' "$SAUTH"  > "$TMP/sentry-auth-token"
printf '%s' "$MAPS"   > "$TMP/google-maps-api-key"
base64 -w0 "$KEYSTORE" > "$TMP/keystore-base64"
kubectl -n jenkins create secret generic jenkins-secrets --from-file="$TMP" --dry-run=client -o yaml | kubectl apply -f -
