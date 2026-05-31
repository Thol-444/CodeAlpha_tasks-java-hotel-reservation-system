# Setup & Installation Guide

## Quick Start (5 minutes)

### Step 1: Install MongoDB

**Option A: Local MongoDB**
- Download from: https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Option B: MongoDB Atlas (Cloud)**
- Create account at: https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/hotel-reservation
PORT=5000
NODE_ENV=development
```

Start backend:
```bash
npm start
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server is running on http://localhost:5000
```

### Step 3: Initialize Sample Rooms

Open a new terminal and run:
```bash
curl -X POST http://localhost:5000/api/rooms/initialize
```

### Step 4: Frontend Setup

In a new terminal:
```bash
cd frontend
npm install
npm start
```

App opens at: `http://localhost:3000`

## Environment Variables

### Backend .env
```
# MongoDB
MONGODB_URI=mongodb://localhost:27017/hotel-reservation
# or for MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel-reservation

# Server
PORT=5000
NODE_ENV=development
```

### Frontend .env (optional)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Common Issues & Solutions

### Issue: "Cannot find module 'mongoose'"
**Solution:**
```bash
cd backend
npm install mongoose
```

### Issue: "ECONNREFUSED: MongoDB connection failed"
**Solution:**
- Start MongoDB: `mongod`
- Or update `.env` with correct MongoDB URI
- For MongoDB Atlas, ensure whitelist includes your IP

### Issue: "Port 5000 already in use"
**Solution (Windows):**
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solution (Mac/Linux):**
```bash
lsof -ti:5000 | xargs kill -9
```

### Issue: CORS errors in frontend
**Solution:**
- Backend has CORS enabled by default
- Ensure backend is running on port 5000
- Clear browser cache and refresh

### Issue: "React app won't start"
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

## Verification Checklist

- [ ] MongoDB is running
- [ ] Backend dependencies installed (`npm install` in backend folder)
- [ ] `.env` file configured with MongoDB URI
- [ ] Backend server running on port 5000
- [ ] Rooms initialized (POST to `/api/rooms/initialize`)
- [ ] Frontend dependencies installed (`npm install` in frontend folder)
- [ ] Frontend app running on port 3000
- [ ] Can see home page in browser

## Testing the Application

1. **Search Rooms**
   - Go to "Search Rooms"
   - Select a location
   - Click "Search"

2. **Make Reservation**
   - Go to "Make Reservation"
   - Fill in customer details
   - Select a room
   - Enter check-in/check-out dates
   - Select payment method
   - Click "Confirm Booking"

3. **View Bookings**
   - Go to "View Bookings"
   - See all your bookings
   - Filter by status

4. **Cancel Booking**
   - Go to "Cancel Booking"
   - Enter a Booking ID
   - Confirm cancellation

## Development Tips

### Backend Development
```bash
# Use nodemon for auto-reload
cd backend
npm install --save-dev nodemon
npm run dev
```

### Frontend Development
- React DevTools browser extension recommended
- Use React Developer Tools for debugging
- Check Network tab in browser DevTools for API calls

### Database Inspection
```bash
# Using MongoDB CLI
mongo

# Switch to database
use hotel-reservation

# View rooms
db.rooms.find()

# View bookings
db.bookings.find()
```

Or use MongoDB Compass GUI application.

## Production Deployment

### Backend Deployment (Heroku/Railway)
1. Add `Procfile`:
   ```
   web: node server.js
   ```

2. Set environment variables on hosting platform
3. Deploy using platform CLI

### Frontend Deployment (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy `build` folder to hosting

## Support & Resources

- MongoDB Docs: https://docs.mongodb.com
- Express Docs: https://expressjs.com
- React Docs: https://react.dev
- Mongoose Docs: https://mongoosejs.com

---

For more help, refer to main README.md
