#!/usr/bin/env bash
# One-time provisioning on the existing Ubuntu/Nginx server. Use only a PUBLIC SSH key.
set -euo pipefail
[[ $EUID -eq 0 ]] || { echo 'Run as root'; exit 1; }
[[ $# -eq 1 && -f "$1" ]] || { echo 'Usage: bash bootstrap-vds.sh /path/to/olnoofin_deploy.pub'; exit 1; }
for cmd in nginx rsync curl ssh-keygen adduser systemctl; do command -v "$cmd" >/dev/null || { echo "Missing required command: $cmd"; exit 1; }; done
pub=$(cat "$1")
[[ "$pub" =~ ^ssh-ed25519[[:space:]][A-Za-z0-9+/=]+([[:space:]].*)?$ && "$pub" != *$'\n'* ]] || { echo 'Provide a single ssh-ed25519 public key, not a private key'; exit 1; }
ssh-keygen -lf "$1" >/dev/null
user=olnoofin-deploy
site=/var/www/olnoofin.ru
conf=/etc/nginx/sites-available/olnoofin.ru
link=/etc/nginx/sites-enabled/olnoofin.ru
[[ -d /etc/nginx/sites-available && -d /etc/nginx/sites-enabled ]] || { echo 'Expected Ubuntu Nginx layout not found'; exit 1; }
[[ ! -L "$site" && ! -L "$site/releases" ]] || { echo 'Refusing to use symlinked site directory'; exit 1; }
if [[ -e "$site" && ! -f "$site/.olnoofin-deployment" ]]; then echo 'Existing site directory is not managed by this script; stop'; exit 1; fi
if [[ -e "$conf" || -L "$conf" || -e "$link" || -L "$link" ]]; then echo 'An existing Nginx configuration was found; do not overwrite it. Review manually.'; exit 1; fi
nginx -t
if nginx -T 2>/dev/null | grep -E '^[[:space:]]*server_name[[:space:]]+([^;]*[[:space:]])?olnoofin\.ru([[:space:];]|$)' >/dev/null; then echo 'A virtual host with this domain already exists; stop'; exit 1; fi
if ! id "$user" >/dev/null 2>&1; then adduser --disabled-password --gecos '' "$user"; fi
home=$(getent passwd "$user" | cut -d: -f6)
[[ "$home" == /home/olnoofin-deploy ]] || { echo 'Unexpected user home; stop'; exit 1; }
install -d -o "$user" -g "$user" -m 700 "$home/.ssh"
touch "$home/.ssh/authorized_keys"
chown "$user:$user" "$home/.ssh/authorized_keys"
chmod 600 "$home/.ssh/authorized_keys"
line="restrict $pub"
grep -qxF "$line" "$home/.ssh/authorized_keys" || printf '%s\n' "$line" >> "$home/.ssh/authorized_keys"
install -d -o "$user" -g "$user" -m 755 "$site" "$site/releases"
touch "$site/.olnoofin-deployment"
cat > "$conf" <<'NGINX'
server {
    listen 80;
    server_name olnoofin.ru;
    root /var/www/olnoofin.ru/current;
    index index.html;
    location / { try_files $uri $uri/ $uri.html =404; }
    location /_next/static/ { expires 1y; add_header Cache-Control "public, immutable"; try_files $uri =404; }
}
NGINX
ln -s "$conf" "$link"
if ! nginx -t; then rm -f "$link" "$conf"; echo 'Invalid configuration; removed only the new site config'; exit 1; fi
systemctl reload nginx
printf 'Provisioning complete. Set DNS A record, configure GitHub secrets, then run CI.\n'
