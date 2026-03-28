#!/usr/bin/env pwsh

Write-Host "Starting University Finder System..." -ForegroundColor Cyan
Write-Host ""

# Kill existing processes
Write-Host "Stopping existing services..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process python -ErrorAction SilentlyContinue | Where-Object { $_.ProcessName -eq "python" } | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "Existing services stopped" -ForegroundColor Green
Write-Host ""

# Start Backend
Write-Host "Starting Backend Server (Port 5000)..." -ForegroundColor Cyan
$backend = Start-Job -ScriptBlock {
    Set-Location "D:\Project\university-finder-app\backend"
    node src/index.js 2>&1
} -Name "Backend"
Start-Sleep -Seconds 5

# Start ML Engine
Write-Host "Starting ML Engine (Port 5001)..." -ForegroundColor Cyan
$ml = Start-Job -ScriptBlock {
    Set-Location "D:\Project\university-finder-app\ml-engine"
    & ".\venv\Scripts\python.exe" app.py 2>&1
} -Name "MLEngine"
Start-Sleep -Seconds 5

# Start Frontend
Write-Host "Starting Frontend Server (Port 3000)..." -ForegroundColor Cyan
$frontend = Start-Job -ScriptBlock {
    Set-Location "D:\Project\university-finder-app\frontend"
    npm run dev 2>&1
} -Name "Frontend"
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "ALL SERVICES STARTED SUCCESSFULLY!" -ForegroundColor Green
Write-Host ""
Write-Host "Access Points:" -ForegroundColor Cyan
Write-Host "   Frontend:  http://192.168.1.13:3000" -ForegroundColor White
Write-Host "   Backend:   http://localhost:5000" -ForegroundColor White
Write-Host "   ML Engine: http://localhost:5001" -ForegroundColor White
Write-Host ""
Write-Host "Running Jobs:" -ForegroundColor Cyan
Get-Job | Format-Table Name, State, HasMoreData
Write-Host ""
Write-Host "Services are running. Check status with: Get-Job | Format-Table" -ForegroundColor Yellow
