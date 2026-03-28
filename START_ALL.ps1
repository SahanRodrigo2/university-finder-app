# Start all University Finder services

Write-Host "
============================================
  Starting University Finder Services
============================================
" -ForegroundColor Green

# Kill any existing processes
Write-Host "Cleaning up existing processes..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process python -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep 2

# Start Backend
Write-Host "Starting Backend Server (port 5000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd 'D:\Project\university-finder-app\backend'; node src/index.js`""
Start-Sleep 3

# Start ML Engine
Write-Host "Starting ML Engine (port 5001)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd 'D:\Project\university-finder-app\ml-engine'; & '.\venv\Scripts\python.exe' app.py`""
Start-Sleep 3

# Start Frontend
Write-Host "Starting Frontend Server (port 3000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd 'D:\Project\university-finder-app\frontend'; npm run dev`""

Write-Host "
============================================
  All services started!
============================================

Backend:   http://localhost:5000
ML Engine: http://localhost:5001
Frontend:  http://192.168.1.13:3000

" -ForegroundColor Green

Start-Sleep 3
