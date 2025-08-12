Write-Host "Starting School Management System Services..." -ForegroundColor Green
Write-Host ""

# Check if Docker is running
try {
    docker info | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    Read-Host "Press Enter to continue anyway..."
}

Write-Host ""
Write-Host "1. Starting MongoDB..." -ForegroundColor Yellow
docker-compose up -d mongodb
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ MongoDB failed to start. Please check Docker status." -ForegroundColor Red
    Read-Host "Press Enter to continue anyway..."
}

Write-Host ""
Write-Host "2. Waiting for MongoDB to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "3. Starting Backend..." -ForegroundColor Yellow
Set-Location "back-end"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
Set-Location ".."

Write-Host ""
Write-Host "4. Starting Frontend..." -ForegroundColor Yellow
Set-Location "front-end"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start"
Set-Location ".."

Write-Host ""
Write-Host "🚀 Services are starting up..." -ForegroundColor Green
Write-Host "   - Backend: http://localhost:5000" -ForegroundColor Cyan
Write-Host "   - Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "   - Health Check: http://localhost:5000/health" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Enter to exit this script (services will continue running)" -ForegroundColor Yellow
Read-Host 