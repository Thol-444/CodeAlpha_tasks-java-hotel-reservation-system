#!/bin/bash

# Hotel Reservation System - Frontend Startup Script

echo ""
echo "========================================"
echo "  HOTEL RESERVATION SYSTEM - FRONTEND"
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

# Check if backend is running
echo "[INFO] Make sure backend is running on http://localhost:5000"
echo ""

# Start Frontend
echo ""
echo "[INFO] Starting Frontend Application..."
echo "Navigating to frontend folder..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing frontend dependencies..."
    npm install
fi

echo ""
echo "========================================"
echo "  FRONTEND APP STARTING..."
echo "========================================"
echo ""
echo "Frontend will open in browser at: http://localhost:3000"
echo "Press Ctrl+C to stop the frontend"
echo ""
echo "========================================"
echo ""

# Start frontend
npm start
