# TITAN no longer uses a local Cloudflare quick tunnel on ASUS.
# Public HTTPS is the named tunnel on Lenovo:
#   https://api-titan.vzapare.ru  →  127.0.0.1:3001
# (same connector as СамоСтрой: samostroy-tunnel systemd user unit)
$ErrorActionPreference = "Stop"
Write-Host @"
Local quick tunnel on ASUS is deprecated for TITAN.

Configured hostname: https://api-titan.vzapare.ru
Check: curl.exe -s https://api-titan.vzapare.ru/health

If health is 502: API container is not running on Lenovo :3001.
  1) Restore LAN SSH to sa@192.168.1.39
  2) .\deploy\sync-to-lenovo.ps1

Do not start cloudflared on this Windows machine for TITAN payments.
"@
exit 1
