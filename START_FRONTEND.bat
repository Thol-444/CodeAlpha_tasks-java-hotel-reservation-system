@echo off
REM Hotel Reservation System - Frontend Startup Script

echo.
echo ===============================================
echo   HOTEL RESERVATION SYSTEM - FRONTEND
echo ===============================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org
    pause
    exit /b 1
)

echo [✓] Node.js is installed
echo.

REM Check if backend is running
echo [INFO] Make sure backend is running on http://localhost:5000
echo.

REM Start Frontend
echo.
echo [INFO] Starting Frontend Application...
echo Navigating to frontend folder...
cd frontend

if not exist "node_modules" (
    echo [INFO] Installing frontend dependencies...
    call npm install
)

echo.
echo ===============================================
echo   FRONTEND APP STARTING...
echo ===============================================
echo.
echo Frontend will open in browser at: http://localhost:3000
echo Press Ctrl+C to stop the frontend
echo.
echo ===============================================
echo.

REM Start frontend
call npm start

pause
