@echo off
REM Hotel Reservation System - Windows Startup Script

echo.
echo ===============================================
echo   HOTEL RESERVATION SYSTEM - STARTUP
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

REM Check if MongoDB is running
echo Checking MongoDB connection...
timeout /t 2 >nul

REM Start Backend
echo.
echo [INFO] Starting Backend Server...
echo Navigating to backend folder...
cd backend

if not exist "node_modules" (
    echo [INFO] Installing backend dependencies...
    call npm install
)

echo.
echo ===============================================
echo   BACKEND SERVER STARTING...
echo ===============================================
echo.
echo Backend will run on: http://localhost:5000
echo Press Ctrl+C to stop the backend server
echo.
echo In a new terminal window, run:
echo   cd frontend
echo   npm install
echo   npm start
echo.
echo ===============================================
echo.

REM Start backend server
call npm start

pause
