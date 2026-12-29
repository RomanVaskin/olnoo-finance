#!/usr/bin/env bash
set -euo pipefail

# CI production job only; never run from pull_request.
: "${DEPLOY_HOST:?Set DEPLOY_HOST in production environment}"
: "${DEPLOY_SSH_KEY:?Set DEPLOY_SSH_KEY in production environment}"
: "${DEPLOY_KNOWN_HOSTS:?Set DEPLOY_KNOWN_HOSTS in production environment}"
: "${GITHUB_SHA:?GitHub Actions commit required}"
: "${GITHUB_RUN_ID:?GitHub Actions run ID required}"
: "${GITHUB_RUN_ATTEMPT:?GitHub Actions run attempt required}"
[[ "$DEPLOY_HOST" =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]] || { echo 'Invalid deploy host'; exit 1; }
release="${GITHUB_SHA}-${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}"
[[ "$release" =~ ^[a-f0-9]{40}-[0-9]+-[0-9]+$ ]] || { echo 'Invalid release identifier'; exit 1; }
test -s out/index.html
test -s out/brand/olnoo-logo.svg
site=/var/www/olnoofin.ru
target="olnoofin-deploy@$DEPLOY_HOST"
keydir=$(mktemp -d)
trap 'rm -rf -- "$keydir"' EXIT
umask 077
printf '%s\n' "$DEPLOY_SSH_KEY" > "$keydir/key"
printf '%s\n' "$DEPLOY_KNOWN_HOSTS" > "$keydir/known_hosts"
chmod 600 "$keydir/key" "$keydir/known_hosts"
ssh_args=(-i "$keydir/key" -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$keydir/known_hosts" -o ConnectTimeout=15 -o ServerAliveInterval=20 -o ServerAliveCountMax=3)
ssh "${ssh_args[@]}" "$target" "test -f '$site/.olnoofin-deployment' && test -d '$site/releases' && mkdir '$site/releases/$release'"
rsync -az --chmod=D755,F644 -e "ssh -i $keydir/key -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$keydir/known_hosts -o ConnectTimeout=15" out/ "$target:$site/releases/$release/"
ssh "${ssh_args[@]}" "$target" 'bash -s' -- "$release" <<'REMOTE'
set -euo pipefail
site=/var/www/olnoofin.ru
release="$1"
[[ "$release" =~ ^[a-f0-9]{40}-[0-9]+-[0-9]+$ ]]
test -f "$site/.olnoofin-deployment"
test -s "$site/releases/$release/index.html"
test -s "$site/releases/$release/brand/olnoo-logo.svg"
if [[ -e "$site/current" && ! -L "$site/current" ]]; then echo 'Refusing to replace non-symlink'; exit 1; fi
old=$(readlink "$site/current" || true)
next="$site/.current-$release"
ln -s "releases/$release" "$next"
mv -Tf "$next" "$site/current"
# Check the actual virtual host, including HTTPS if already configured.
if ! html=$(curl -fsSL --max-time 15 --resolve olnoofin.ru:80:127.0.0.1 --resolve olnoofin.ru:443:127.0.0.1 http://olnoofin.ru/) || ! grep -Fq 'OLNOO Finance' <<<"$html"; then
  if [[ -n "$old" ]]; then ln -s "$old" "$next"; mv -Tf "$next" "$site/current"; else rm -f "$site/current"; fi
  echo 'HTTP check failed; restored previous release'; exit 1
fi
echo "Published $release"
REMOTE
