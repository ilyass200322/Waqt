#!/usr/bin/env bash
# Read-only check of the Learner Lab session before running Terraform. Creates nothing.
REGION=${1:-us-east-1}
echo "== Identity";  aws sts get-caller-identity --query Arn --output text || { echo "Credentials missing or expired: copy them again from the lab page."; exit 1; }
echo "== Lab roles"; aws iam list-roles --query "Roles[?contains(RoleName,'Lab')].RoleName" --output text || echo "cannot list roles"
echo "== EKS access ($REGION)"; aws eks list-clusters --region "$REGION" --output text && echo "list-clusters allowed" || echo "EKS NOT AVAILABLE"
echo "== Roles EKS can assume"
for r in $(aws iam list-roles --query "Roles[?contains(RoleName,'Lab')].RoleName" --output text 2>/dev/null); do
  s=$(aws iam get-role --role-name "$r" --query "Role.AssumeRolePolicyDocument.Statement[].Principal.Service" --output text 2>/dev/null)
  c=no; n=no; grep -q eks.amazonaws.com <<<"$s" && c=yes; grep -q ec2.amazonaws.com <<<"$s" && n=yes
  echo "$r  cluster:$c  nodes:$n"
done
echo "== Running instances ($REGION)"; aws ec2 describe-instances --region "$REGION" --filters Name=instance-state-name,Values=running --query "length(Reservations[].Instances[])" --output text
