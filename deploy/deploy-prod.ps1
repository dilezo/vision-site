# Deploy vision-site from Windows PowerShell to the production server over SSH/SCP.
# Usage:
#   .\deploy\deploy-prod.ps1 -SshTarget user@vision.my-website.com
#   .\deploy\deploy-prod.ps1 -SshTarget user@vision.my-website.com -SetupNginx

param(
    [string]$SshTarget = $env:VISION_SSH_HOST,
    [string]$RemoteWebRoot = "/var/www/vision.my-website.com",
    [switch]$SetupNginx,
    [string]$CertbotEmail = ""
)

$ErrorActionPreference = "Stop"

if (-not $SshTarget) {
    Write-Error "Provide -SshTarget user@host (or set `$env:VISION_SSH_HOST)."
    exit 1
}

$RepoRoot = Split-Path -Parent $PSScriptRoot
$Archive = Join-Path $env:TEMP "vision-site-deploy.tar.gz"
$RemoteArchive = "/tmp/vision-site-deploy.tar.gz"
$RemoteExtract = "/tmp/vision-site-extract"

Push-Location $RepoRoot
try {
    if (Test-Path $Archive) {
        Remove-Item -Force $Archive
    }
    Write-Host "[deploy] Packaging static bundle..."
    & tar -czf $Archive index.html styles.css app.js assets deploy
    if ($LASTEXITCODE -ne 0) {
        throw "tar failed with exit code $LASTEXITCODE"
    }

    Write-Host "[deploy] Uploading bundle to ${SshTarget}..."
    & scp $Archive "${SshTarget}:${RemoteArchive}"
    if ($LASTEXITCODE -ne 0) {
        throw "scp failed with exit code $LASTEXITCODE"
    }

    $setupLine = ""
    if ($SetupNginx) {
        $emailPrefix = ""
        if ($CertbotEmail) {
            $safeEmail = $CertbotEmail -replace "'", ""
            $emailPrefix = "CERTBOT_EMAIL='$safeEmail' "
        }
        $setupLine = "sudo ${emailPrefix}WEBROOT='$RemoteWebRoot' bash $RemoteExtract/deploy/setup-nginx.sh;"
    }

    $remoteScript = @"
set -euo pipefail
rm -rf '$RemoteExtract'
mkdir -p '$RemoteExtract'
tar -xzf '$RemoteArchive' -C '$RemoteExtract'
tr -d '\r' < '$RemoteExtract/deploy/setup-nginx.sh' > '$RemoteExtract/deploy/setup-nginx.sh.lf' && mv '$RemoteExtract/deploy/setup-nginx.sh.lf' '$RemoteExtract/deploy/setup-nginx.sh'
chmod +x '$RemoteExtract/deploy/setup-nginx.sh' '$RemoteExtract/deploy/deploy-prod.sh'
sudo mkdir -p '$RemoteWebRoot/assets'
sudo cp '$RemoteExtract/index.html' '$RemoteExtract/styles.css' '$RemoteExtract/app.js' '$RemoteWebRoot/'
sudo cp -r '$RemoteExtract/assets/.' '$RemoteWebRoot/assets/'
sudo chown -R www-data:www-data '$RemoteWebRoot' 2>/dev/null || sudo chown -R nginx:nginx '$RemoteWebRoot' 2>/dev/null || true
sudo chmod -R u=rwX,go=rX '$RemoteWebRoot'
$setupLine
rm -rf '$RemoteExtract' '$RemoteArchive'
"@
    $remoteCmd = $remoteScript -replace "`r`n", "`n"
    Write-Host "[deploy] Applying files on ${SshTarget}..."
    & ssh -t $SshTarget $remoteCmd
    if ($LASTEXITCODE -ne 0) {
        throw "ssh deployment failed with exit code $LASTEXITCODE"
    }

    Write-Host "[done] Deployment to ${SshTarget}:${RemoteWebRoot} succeeded."
}
finally {
    if (Test-Path $Archive) {
        Remove-Item -Force $Archive
    }
    Pop-Location
}
