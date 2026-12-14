#!/usr/bin/env bash
set -euo pipefail

# Deploy vision-site static files to production.
# Mode 1 (on the server):
#   sudo ./deploy/deploy-prod.sh
# Mode 2 (remote push via SSH from Linux/macOS):
#   VISION_SSH_HOST=user@vision.my-website.com ./deploy/deploy-prod.sh

DOMAIN="${DOMAIN:-vision.my-website.com}"
WEBROOT="${WEBROOT:-/var/www/vision.my-website.com}"
SSH_HOST="${VISION_SSH_HOST:-}"

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)"

if [[ -n "$SSH_HOST" ]]; then
    echo "[deploy] Uploading production bundle to ${SSH_HOST}:${WEBROOT}..."
    tar -C "$REPO_ROOT" -czf - index.html styles.css app.js assets deploy | ssh "$SSH_HOST" bash -s -- "$WEBROOT" << 'REMOTE_EOF'
set -euo pipefail
WEBROOT="$1"
STAGE="/tmp/vision-site-deploy-$$"
trap 'rm -rf "$STAGE"' EXIT
mkdir -p "$STAGE"
tar -xzf - -C "$STAGE"
sudo mkdir -p "$WEBROOT/assets"
sudo cp "$STAGE/index.html" "$STAGE/styles.css" "$STAGE/app.js" "$WEBROOT/"
sudo cp -r "$STAGE/assets/." "$WEBROOT/assets/"
sudo chown -R www-data:www-data "$WEBROOT" 2>/dev/null || sudo chown -R nginx:nginx "$WEBROOT" 2>/dev/null || true
sudo chmod -R u=rwX,go=rX "$WEBROOT"
REMOTE_EOF
    if command -v curl >/dev/null 2>&1; then
        echo "[check] Verifying https://${DOMAIN}..."
        curl -fsSI "https://${DOMAIN}" | head -n 5 || true
    fi
    echo "[done] Remote production deployment completed."
    exit 0
fi

# Local server deployment
if [[ ! -w "$(dirname "$WEBROOT")" && "${EUID:-$(id -u)}" -ne 0 ]]; then
    echo "Error: run with sudo on the server, or set VISION_SSH_HOST=user@server." >&2
    exit 1
fi

STAGE_DIR="$(dirname "$WEBROOT")/.vision-staging-$$"
trap 'rm -rf "$STAGE_DIR"' EXIT
mkdir -p "$STAGE_DIR/assets"
cp "$REPO_ROOT/index.html" "$REPO_ROOT/styles.css" "$REPO_ROOT/app.js" "$STAGE_DIR/"
cp -r "$REPO_ROOT/assets/." "$STAGE_DIR/assets/"
chmod -R u=rwX,go=rX "$STAGE_DIR"

mkdir -p "$WEBROOT/assets"
cp "$STAGE_DIR/index.html" "$STAGE_DIR/styles.css" "$STAGE_DIR/app.js" "$WEBROOT/"
cp -r "$STAGE_DIR/assets/." "$WEBROOT/assets/"
chown -R www-data:www-data "$WEBROOT" 2>/dev/null || chown -R nginx:nginx "$WEBROOT" 2>/dev/null || true
chmod -R u=rwX,go=rX "$WEBROOT"

if command -v nginx >/dev/null 2>&1 && [[ "${EUID:-$(id -u)}" -eq 0 ]]; then
    nginx -t
fi

echo "[done] Deployed vision-site to ${WEBROOT}."
