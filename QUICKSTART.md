# Quick Start Guide - Hotel Reservation System

## 🚀 Fastest Way to Get Started (10 minutes)

### Prerequisites
- ✅ Node.js installed (https://nodejs.org)
- ✅ MongoDB installed OR MongoDB Atlas account

### Option 1: Windows Users

1. **Open Command Prompt (cmd) or PowerShell**

2. **Navigate to project folder:**
   ```
   cd d:\hotel-reservation-java-internship
   ```

3. **Open two terminals side by side**

4. **In Terminal 1 - Start Backend:**
   ```
   START_BACKEND.bat
   ```
   Wait for: `🚀 Server is running on http://localhost:5000`

5. **In Terminal 2 - Start Frontend:**
   ```
   START_FRONTEND.bat
   ```
   Wait for browser to open at `http://localhost:3000`

### Option 2: Mac/Linux Users

1. **Open Terminal**

2. **Navigate to project folder:**
   ```bash
   cd /path/to/hotel-reservation-java-internship
   ```

3. **Open two terminal windows**

4. **In Terminal 1 - Start Backend:**
   ```bash
   chmod +x START_BACKEND.sh
   ./START_BACKEND.sh
   ```

5. **In Terminal 2 - Start Frontend:**
   ```bash
   chmod +x START_FRONTEND.sh
   ./START_FRONTEND.sh
   ```

### Step 3: Initialize Sample Data

In a browser or new terminal, run:
```bash
curl -X POST http://localhost:5000/api/rooms/initialize
```

### Step 4: Try the App!

1. Go to http://localhost:3000
2. Click "Search Rooms" → Select Location → Search
3. Click "Make Reservation" → Fill form → Confirm
4. Click "View Bookings" to see all reservations
5. Click "Cancel Booking" → Enter Booking ID to cancel

---

## 📋 Manual Setup (If Scripts Don't Work)

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup (new terminal)
```bash
cd frontend
npm install
npm start
```

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 5000 in use | Change PORT in `backend/.env` |
| MongoDB connection error | Start MongoDB or update MONGODB_URI in `.env` |
| npm command not found | Install Node.js from nodejs.org |
| Port 3000 in use | Frontend will ask to use port 3001 |

---

## 📚 Full Documentation

- **Complete Setup:** See `SETUP.md`
- **API Documentation:** See `API.md`
- **Project Details:** See `README.md`

---

## ✅ Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can view home page in browser
- [ ] Can search rooms by location
- [ ] Can make a reservation
- [ ] Can view all bookings

---

## 💬 Need Help?

1. Check the documentation files (README.md, SETUP.md, API.md)
2. Check browser console for errors (F12)
3. Check terminal output for error messages
4. Ensure MongoDB is running
5. Ensure ports 3000 and 5000 are available

---

**Happy Booking! 🏨**
