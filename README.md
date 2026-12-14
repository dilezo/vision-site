# Vision — Official Showcase Website (`vision.my-website.com`)

Self-contained static showcase site for **[Vision](https://github.com/dilezo/vision)** (`v0.5.0`) — zero build tools, zero `node_modules`, instant self-hosting.

## Local Preview

```bash
python -m http.server 8080
# Open http://localhost:8080
```

## Production Setup & Deployment (`vision.my-website.com`)

All deployment assets live in `deploy/`:

- `deploy/vision.my-website.com.bootstrap.conf` — Temporary HTTP-only Nginx config (serves `/.well-known/acme-challenge/` on port 80 for the first Let's Encrypt certificate).
- `deploy/vision.my-website.com.conf` — Final hardened HTTPS Nginx config (TLS 1.2/1.3, HSTS, strict CSP, `X-Frame-Options: DENY`, ACME challenge passthrough for renewals, gzip, 7d static asset caching).
- `deploy/setup-nginx.sh` — First-time server script that deploys the bootstrap Nginx config, issues the initial Let's Encrypt certificate via `certbot`, switches to the hardened HTTPS config, and enables `certbot.timer`.
- `deploy/deploy-prod.sh` — Production deployment script (runs locally on the server or pushes via SSH when `VISION_SSH_HOST` is set).
- `deploy/deploy-prod.ps1` — Windows PowerShell script to push updates (and optionally run `-SetupNginx`) over `scp` + `ssh`.

### Step 1 — First-Time Nginx + Certificate Rollout

**Directly on the Linux server:**
```bash
sudo CERTBOT_EMAIL="admin@my-website.com" bash deploy/setup-nginx.sh
```

**Or from Windows PowerShell (deploys files + installs Nginx + gets first cert + enables HTTPS):**
```powershell
.\deploy\deploy-prod.ps1 -SshTarget user@vision.my-website.com -SetupNginx -CertbotEmail "admin@my-website.com"
```

### Step 2 — Subsequent Production Updates

**From Windows PowerShell:**
```powershell
.\deploy\deploy-prod.ps1 -SshTarget user@vision.my-website.com
```

**From Linux / macOS (push via SSH):**
```bash
VISION_SSH_HOST=user@vision.my-website.com ./deploy/deploy-prod.sh
```

**Or directly on the server after `git pull`:**
```bash
sudo ./deploy/deploy-prod.sh
```
