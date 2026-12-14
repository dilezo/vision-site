#!/usr/bin/env bash
set -euo pipefail

# Bootstrap Nginx + first Let's Encrypt certificate + hardened HTTPS vhost for vision.my-website.com.
# Usage:
#   sudo CERTBOT_EMAIL="admin@my-website.com" ./deploy/setup-nginx.sh

DOMAIN="${DOMAIN:-vision.my-website.com}"
WEBROOT="${WEBROOT:-/var/www/vision.my-website.com}"
CERTBOT_WEBROOT="${CERTBOT_WEBROOT:-/var/www/certbot}"
CERTBOT_EMAIL="${CERTBOT_EMAIL:-}"

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)"
BOOTSTRAP_CONF="$SCRIPT_DIR/vision.my-website.com.bootstrap.conf"
PROD_CONF="$SCRIPT_DIR/vision.my-website.com.conf"

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
    echo "Error: run this script as root (sudo $0)." >&2
    exit 1
fi

for req in "$BOOTSTRAP_CONF" "$PROD_CONF" "$REPO_ROOT/index.html"; do
    if [[ ! -f "$req" ]]; then
        echo "Error: missing required file: $req" >&2
        exit 1
    fi
done

install_missing_packages() {
    local pkgs=()
    command -v nginx >/dev/null 2>&1 || pkgs+=("nginx")
    command -v certbot >/dev/null 2>&1 || pkgs+=("certbot")
    [[ "${#pkgs[@]}" -eq 0 ]] && return 0

    echo "[setup] Installing missing packages: ${pkgs[*]}"
    if command -v apt-get >/dev/null 2>&1; then
        apt-get update
        apt-get install -y "${pkgs[@]}"
    elif command -v dnf >/dev/null 2>&1; then
        dnf install -y "${pkgs[@]}"
    else
        echo "Error: unsupported package manager. Install nginx and certbot manually." >&2
        exit 1
    fi
}

render_conf() {
    local src="$1"
    local dst="$2"
    sed \
        -e "s|vision\.my-website\.com|${DOMAIN}|g" \
        -e "s|/var/www/${DOMAIN}|${WEBROOT}|g" \
        -e "s|/var/www/certbot|${CERTBOT_WEBROOT}|g" \
        "$src" > "$dst"
}

sync_site_files() {
    mkdir -p "$WEBROOT/assets" "$CERTBOT_WEBROOT"
    cp "$REPO_ROOT/index.html" "$REPO_ROOT/styles.css" "$REPO_ROOT/app.js" "$WEBROOT/"
    cp -r "$REPO_ROOT/assets/." "$WEBROOT/assets/"
    chown -R www-data:www-data "$WEBROOT" 2>/dev/null || chown -R nginx:nginx "$WEBROOT" 2>/dev/null || true
    chmod -R u=rwX,go=rX "$WEBROOT"
}

install_missing_packages
sync_site_files

if [[ -d /etc/nginx/sites-available && -d /etc/nginx/sites-enabled ]]; then
    NGINX_CONF_PATH="/etc/nginx/sites-available/${DOMAIN}.conf"
    ln -sf "$NGINX_CONF_PATH" "/etc/nginx/sites-enabled/${DOMAIN}.conf"
else
    NGINX_CONF_PATH="/etc/nginx/conf.d/${DOMAIN}.conf"
fi

CERT_FULLCHAIN="/etc/letsencrypt/live/${DOMAIN}/fullchain.pem"

if [[ ! -f "$CERT_FULLCHAIN" ]]; then
    echo "[setup] Step 1/2: Deploying temporary HTTP config for initial ACME challenge..."
    render_conf "$BOOTSTRAP_CONF" "$NGINX_CONF_PATH"
    nginx -t
    systemctl enable nginx >/dev/null 2>&1 || true
    systemctl reload nginx 2>/dev/null || systemctl restart nginx

    echo "[setup] Requesting initial Let's Encrypt certificate for ${DOMAIN}..."
    CERTBOT_ARGS=(certonly --webroot -w "$CERTBOT_WEBROOT" -d "$DOMAIN")
    if [[ -n "$CERTBOT_EMAIL" ]]; then
        CERTBOT_ARGS+=(--email "$CERTBOT_EMAIL" --agree-tos --non-interactive)
    fi
    certbot "${CERTBOT_ARGS[@]}"
else
    echo "[setup] Existing certificate found at $CERT_FULLCHAIN; skipping bootstrap step."
fi

echo "[setup] Step 2/2: Deploying hardened production HTTPS config..."
render_conf "$PROD_CONF" "$NGINX_CONF_PATH"

if nginx -v 2>&1 | awk -F/ '/nginx\//{split($2,v,"."); if ((v[1]*10000 + v[2]*100 + v[3]) >= 12501) exit 0; else exit 1}'; then
    if ! grep -q "http2 on;" "$NGINX_CONF_PATH"; then
        sed -i '/listen \[::\]:443 ssl;/a\    http2 on;' "$NGINX_CONF_PATH"
    fi
fi

nginx -t
systemctl reload nginx 2>/dev/null || systemctl restart nginx

if systemctl list-unit-files certbot.timer >/dev/null 2>&1; then
    systemctl enable --now certbot.timer >/dev/null 2>&1 || true
fi

echo "[done] https://${DOMAIN} is configured and active."
