# Builds backend microservices and React frontend
$ErrorActionPreference = "Stop"

Write-Host "=== Building StayEase Backend ===" -ForegroundColor Cyan
Push-Location $PSScriptRoot
if (Get-Command mvn -ErrorAction SilentlyContinue) {
    mvn clean package -DskipTests
} else {
    Write-Host "Maven not found locally. Building via Docker Compose..." -ForegroundColor Yellow
    docker compose --profile full build
}
Pop-Location

Write-Host "`n=== Building StayEase Frontend ===" -ForegroundColor Cyan
Push-Location (Join-Path $PSScriptRoot "..\frontend")
npm install
npm run build
Pop-Location

Write-Host "`nBuild completed successfully!" -ForegroundColor Green
