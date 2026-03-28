@echo off
REM Start all three services for University Finder

echo.
echo ============================================
echo   Starting University Finder Services
echo ============================================
echo.

REM Start Backend in a new terminal
echo Starting Backend Server (port 5000)...
start cmd /k "cd D:\Project\university-finder-app\backend && node src/index.js"
timeout /t 3

REM Start ML Engine in a new terminal
echo Starting ML Engine (port 5001)...
start cmd /k "cd D:\Project\university-finder-app\ml-engine && .\venv\Scripts\python.exe app.py"
timeout /t 3

REM Start Frontend in a new terminal
echo Starting Frontend Server (port 3000)...
start cmd /k "cd D:\Project\university-finder-app\frontend && npm run dev"

echo.
echo ============================================
echo   All services starting...
echo ============================================
echo.
echo Backend:   http://localhost:5000
echo ML Engine: http://localhost:5001
echo Frontend:  http://192.168.1.13:3000
echo.
echo Press any key to continue...
pause
