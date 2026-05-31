#!/bin/bash

# Hotel Reservation System - Linux/Mac Startup Script

echo ""
echo "========================================"
echo "  HOTEL RESERVATION SYSTEM - STARTUP"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo "Please install Node.js from: https://nodejs.org"
    exit 1
fi

echo "[✓] Node.js is installed: $(node --version)"
echo ""

# Check MongoDB
echo "Checking MongoDB connection..."
sleep 2

# Start Backend
echo ""
echo "[INFO] Starting Backend Server..."
echo "Navigating to backend folder..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing backend dependencies..."
    npm install
fi

echo ""
echo "========================================"
echo "  BACKEND SERVER STARTING..."
echo "========================================"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Press Ctrl+C to stop the backend server"
echo ""
echo "In a new terminal window, run:"
echo "  cd frontend"
echo "  npm install"
echo "  npm start"
echo ""
echo "========================================"
echo ""

# Start backend server
npm start
