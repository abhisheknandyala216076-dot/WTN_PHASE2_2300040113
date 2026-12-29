# Starts MySQL 8 and Apache Kafka (KRaft) locally using Docker Compose
$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot
Write-Host "Starting StayEase infrastructure (MySQL 8 + Apache Kafka + Kafdrop)..." -ForegroundColor Cyan
docker compose --profile ui up -d mysql kafka kafdrop
if ($LASTEXITCODE -ne 0) {
    Pop-Location
    Write-Host "Failed to start Docker infrastructure. Ensure Docker Desktop is running." -ForegroundColor Red
    exit 1
}
Pop-Location
Write-Host "`nInfrastructure started!" -ForegroundColor Green
Write-Host "  MySQL   : localhost:3306 (user: root / pass: root)"
Write-Host "  Kafka   : localhost:9092"
Write-Host "  Kafdrop : http://localhost:9000"
