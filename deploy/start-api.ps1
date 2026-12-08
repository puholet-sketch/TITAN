# Start TITAN API in Docker (Lenovo)
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ..\apps\api\.env)) {
  Copy-Item ..\apps\api\.env.example ..\apps\api\.env
  Write-Host "Created apps/api/.env — add YOOKASSA keys before real payments."
}

Get-Content ..\apps\api\.env | ForEach-Object {
  if ($_ -match '^\s*#' -or $_ -notmatch '=') { return }
  $k, $v = $_.Split('=', 2)
  Set-Item -Path "Env:$($k.Trim())" -Value $v.Trim()
}

docker compose up -d --build
docker compose ps
curl.exe -s http://127.0.0.1:3001/health
Write-Host ""
