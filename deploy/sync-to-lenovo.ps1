# Sync TITAN → Lenovo ~/titan and rebuild API container (:3001).
# Requires LAN SSH: sa@192.168.1.39 + %USERPROFILE%\.ssh\id_samostroy_lenovo
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$key = Join-Path $env:USERPROFILE ".ssh\id_samostroy_lenovo"
$hostName = if ($env:TITAN_LENOVO_HOST) { $env:TITAN_LENOVO_HOST } else { "192.168.1.39" }
$user = "sa"
$ssh = @("-i", $key, "-o", "BatchMode=yes", "-o", "ConnectTimeout=12", "-o", "StrictHostKeyChecking=accept-new")

if (-not (Test-Path $key)) {
  throw "SSH key not found: $key"
}

Write-Host "Checking SSH $user@$hostName ..."
& ssh @ssh "${user}@${hostName}" "hostname" | Out-Host

Write-Host "Syncing $root -> ~/titan ..."
Push-Location $root
try {
  # Windows tar (bsdtar) — exclude heavy / secret / local leftovers
  $excludes = @(
    "--exclude=node_modules",
    "--exclude=.git",
    "--exclude=apps/web/node_modules",
    "--exclude=apps/api/node_modules",
    "--exclude=apps/web/dist",
    "--exclude=deploy/bin",
    "--exclude=.astro",
    "--exclude=apps/web/.astro"
  )
  & tar @excludes -cf - . | & ssh @ssh "${user}@${hostName}" "mkdir -p ~/titan && cd ~/titan && tar xf -"
} finally {
  Pop-Location
}

Write-Host "Ensuring apps/api/.env on server ..."
& ssh @ssh "${user}@${hostName}" @'
set -e
cd ~/titan
if [ ! -f apps/api/.env ]; then
  cp apps/api/.env.example apps/api/.env
  echo "Created apps/api/.env — add YOOKASSA keys before real payments."
fi
# Export env for compose from apps/api/.env
set -a
. apps/api/.env
set +a
cd deploy
docker compose up -d --build
docker compose ps
curl -sf http://127.0.0.1:3001/health || { echo "health failed"; exit 1; }
echo
'@

Write-Host "Public check (may 502 until tunnel sees :3001):"
try {
  Invoke-RestMethod "https://api-titan.vzapare.ru/health" -TimeoutSec 20 | ConvertTo-Json -Compress
} catch {
  Write-Warning $_.Exception.Message
}

Write-Host "Done. Set GH secret if needed:"
Write-Host '  gh secret set PUBLIC_API_URL --repo puholet-sketch/TITAN --body "https://api-titan.vzapare.ru"'
