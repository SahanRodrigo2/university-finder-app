#!/usr/bin/env pwsh

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     University Finder - Complete System Startup            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

$projectRoot = "D:\Project\university-finder-app"

# Kill any existing processes
Write-Host "🛑 Stopping existing services..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process python -ErrorAction SilentlyContinue | Where-Object { $_.ProcessName -eq "python" } | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "✅ Existing services stopped" -ForegroundColor Green
Write-Host ""

# Start Backend
Write-Host "🚀 Starting Backend Server (Port 5000)..." -ForegroundColor Cyan
$backend = Start-Job -ScriptBlock {
    Set-Location "D:\Project\university-finder-app\backend"
    node src/index.js 2>&1
} -Name "Backend"
Write-Host "⏳ Backend starting..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start ML Engine
Write-Host "🤖 Starting ML Engine (Port 5001)..." -ForegroundColor Cyan
$ml = Start-Job -ScriptBlock {
    Set-Location "D:\Project\university-finder-app\ml-engine"
    & ".\venv\Scripts\python.exe" app.py 2>&1
} -Name "MLEngine"
Write-Host "⏳ ML Engine starting..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start Frontend
Write-Host "🎨 Starting Frontend Server (Port 3000)..." -ForegroundColor Cyan
$frontend = Start-Job -ScriptBlock {
    Set-Location "D:\Project\university-finder-app\frontend"
    npm run dev 2>&1
} -Name "Frontend"
Write-Host "⏳ Frontend starting..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                  ✅ ALL SERVICES STARTED                    ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

Write-Host "📱 Access Points:" -ForegroundColor Cyan
Write-Host "   🌐 Frontend:    http://192.168.1.13:3000" -ForegroundColor White
Write-Host "   🔌 Backend:     http://localhost:5000" -ForegroundColor White
Write-Host "   🤖 ML Engine:   http://localhost:5001" -ForegroundColor White
Write-Host ""

Write-Host "📋 Running Jobs:" -ForegroundColor Cyan
Get-Job | Format-Table Name, State, HasMoreData

Write-Host ""
Write-Host "💡 Commands:" -ForegroundColor Cyan
Write-Host "   Stop:   Stop-Job -Name Backend,Frontend,MLEngine " -ForegroundColor Gray
Write-Host "   Status: Get-Job | Format-Table Name, State" -ForegroundColor Gray
Write-Host "   Logs:   Receive-Job -Name Backend -Keep" -ForegroundColor Gray
Write-Host ""

Write-Host "🎯 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Open http://192.168.1.13:3000 in your browser" -ForegroundColor White
Write-Host "   2. Register a new account or login" -ForegroundColor White
Write-Host "   3. Complete your student profile" -ForegroundColor White
Write-Host "   4. Explore universities and careers" -ForegroundColor White
Write-Host ""

Write-Host "Waiting for services to stabilize. Press Ctrl+C to stop all services..." -ForegroundColor Magenta
Wait-Job -Job @($backend, $frontend, $ml)
