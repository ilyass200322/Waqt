#!/usr/bin/env bash
# Runs the Learner Lab Terraform against a SIMULATED AWS (Moto) on this machine. Free, no account, nothing real is created.
# Usage: scripts/terraform-simulation.sh          (plan + apply, then destroy)
#        KEEP=1 scripts/terraform-simulation.sh   (keep the simulator running to inspect it)
set -euo pipefail
cd "$(dirname "$0")/.."
PORT=5055
WORK=$(mktemp -d)
cleanup() { [ "${KEEP:-0}" = 1 ] || docker rm -f waqt-aws-sim >/dev/null 2>&1 || true; rm -rf "$WORK"; }
trap cleanup EXIT

docker rm -f waqt-aws-sim >/dev/null 2>&1 || true
docker run -d --name waqt-aws-sim -p 127.0.0.1:$PORT:5000 motoserver/moto:latest >/dev/null
for i in $(seq 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/moto-api/" && break; sleep 1; done

cp infra/terraform-lab/*.tf infra/terraform-lab/.terraform.lock.hcl "$WORK"/
# Reuse providers and modules already downloaded by "terraform init", if any.
[ -d infra/terraform-lab/.terraform ] && cp -a infra/terraform-lab/.terraform "$WORK"/
# Point the provider at the simulator, with fake credentials, so that no real AWS call is possible.
{
  echo 'provider "aws" {'
  echo '  access_key = "test"'
  echo '  secret_key = "test"'
  echo '  skip_credentials_validation = true'
  echo '  skip_requesting_account_id  = false'
  echo '  skip_metadata_api_check     = true'
  echo '  s3_use_path_style           = true'
  echo '  endpoints {'
  for s in ec2 ecr eks iam s3 sts; do echo "    $s = \"http://127.0.0.1:$PORT\""; done
  echo '  }'
  echo '}'
  # Moto does not implement EKS add-ons: skipped in the simulation only.
  echo 'resource "aws_eks_addon" "ebs_csi" {'
  echo '  count = 0'
  echo '}'
} > "$WORK/simulation_override.tf"
unset AWS_PROFILE AWS_SESSION_TOKEN
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test \
       AWS_SHARED_CREDENTIALS_FILE=/dev/null AWS_CONFIG_FILE=/dev/null
# The lab provides this role; create a stand-in inside the simulator.
aws --endpoint-url "http://127.0.0.1:$PORT" --region us-east-1 iam create-role --role-name LabRole \
  --assume-role-policy-document '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":["eks.amazonaws.com","ec2.amazonaws.com"]},"Action":"sts:AssumeRole"}]}' >/dev/null

tf() { terraform -chdir="$WORK" "$@"; }
VARS=(-var 'api_allowed_cidrs=["203.0.113.10/32"]' -var allow_destroy=true)
tf init -input=false -no-color >/dev/null
tf plan -input=false -no-color "${VARS[@]}" -out=sim.tfplan | tail -n 12
tf apply -input=false -no-color sim.tfplan
echo "== Resources in the simulated account"
tf state list
tf destroy -auto-approve -input=false -no-color "${VARS[@]}" | tail -n 3
echo "SIMULATION OK (EKS add-on aws-ebs-csi-driver skipped: not supported by the simulator)"
