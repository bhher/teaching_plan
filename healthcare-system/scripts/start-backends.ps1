$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$services = @(
  "auth-service",
  "patient-service",
  "doctor-service",
  "appointment-service",
  "medical-record-service",
  "notification-service",
  "api-gateway"
)

foreach ($svc in $services) {
  $dir = Join-Path $root $svc
  Write-Host "Starting $svc ..." -ForegroundColor Cyan
  Start-Process -FilePath "cmd.exe" -ArgumentList "/k", "cd /d `"$dir`" && mvnw.cmd spring-boot:run" -WindowStyle Normal
  Start-Sleep -Seconds 2
}

Write-Host "All backend start commands launched." -ForegroundColor Green
