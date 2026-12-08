# Quick Cloudflare Tunnel → http://127.0.0.1:3001
# Prints a https://*.trycloudflare.com URL (free, no domain yet).
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$cf = Join-Path $PSScriptRoot "bin\cloudflared.exe"
if (-not (Test-Path $cf)) {
  throw "cloudflared not found at $cf"
}

Write-Host "Starting quick tunnel to http://127.0.0.1:3001 ..."
Write-Host "Leave this window open. Copy the https://....trycloudflare.com URL."
& $cf tunnel --url http://127.0.0.1:3001 --no-autoupdate
