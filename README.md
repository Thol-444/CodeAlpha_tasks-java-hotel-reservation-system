
# Hotel Reservation System - Full Stack Web Application

A modern full-stack web application for hotel room reservations built with React.js, Node.js + Express.js, and MongoDB.

## 🎯 Features

1. **Search Available Rooms** - Filter rooms by location (Ranga Reddy, Banjara Hills, Madhapur, Falaknuma, Hitech City)
2. **Make a Reservation** - Book rooms with customer details, check-in/check-out dates, and payment method
3. **Cancel Reservation** - Cancel bookings by Booking ID
4. **View All Bookings** - Track all reservations with detailed information
5. **GST Calculation** - Automatic 18% GST calculation on room price
6. **Multiple Payment Options** - UPI, Card, Cash, Net Banking

## 🏨 Room Types & Pricing

- **Standard Room** - ₹2,500/night
- **Deluxe Room** - ₹4,500/night
- **Suite** - ₹8,000/night

## 📁 Project Structure

```
hotel-reservation-java-internship/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── Room.js               # Room schema
│   │   └── Booking.js            # Booking schema
│   ├── controllers/
│   │   ├── roomController.js     # Room operations
│   │   └── bookingController.js  # Booking operations
│   ├── routes/
│   │   ├── roomRoutes.js         # Room endpoints
│   │   └── bookingRoutes.js      # Booking endpoints
│   ├── server.js                 # Express server
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchRooms.js
│   │   │   ├── MakeReservation.js
│   │   │   ├── CancelReservation.js
│   │   │   └── ViewBookings.js
│   │   ├── services/
│   │   │   └── api.js            # API calls
│   │   ├── styles/
│   │   │   ├── index.css         # Global styles
│   │   │   ├── SearchRooms.css
│   │   │   ├── MakeReservation.css
│   │   │   ├── CancelReservation.css
│   │   │   └── ViewBookings.css
│   │   ├── App.js                # Main App component
│   │   └── index.js              # Entry point
│   ├── package.json
│   ├── .gitignore
│   └── README.md
│
├── Booking.java                  # Original Java files
├── HotelReservation.java
└── Room.java
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB connection:**
   - Edit `.env` file with your MongoDB URI
   - Default: `mongodb://localhost:27017/hotel-reservation`
   - For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/hotel-reservation`

4. **Start the backend server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   Server will run on: `http://localhost:5000`

### Frontend Setup

1. **In a new terminal, navigate to frontend folder:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   App will open in browser at: `http://localhost:3000`

## 📡 API Endpoints

### Room Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/rooms/initialize` | Initialize sample rooms in database |
| GET | `/api/rooms` | Get all rooms |
| GET | `/api/rooms/available` | Get available rooms only |
| GET | `/api/rooms/search?location=LocationName` | Search rooms by location |
| GET | `/api/rooms/:id` | Get room by ID |

### Booking Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings/make` | Create a new booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/active` | Get active bookings only |
| GET | `/api/bookings/:id` | Get booking by MongoDB ID |
| GET | `/api/bookings/by-id/:bookingId` | Get booking by Booking ID |
| PUT | `/api/bookings/cancel/:id` | Cancel a booking |

## 📝 Usage Examples

### Initialize Sample Rooms

```bash
curl -X POST http://localhost:5000/api/rooms/initialize
```

### Search Rooms by Location

```bash
curl http://localhost:5000/api/rooms/search?location=Ranga%20Reddy
```

### Make a Reservation

```bash
curl -X POST http://localhost:5000/api/bookings/make \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerAddress": "123 Main St",
    "customerEmail": "john@example.com",
    "customerPhone": "9876543210",
    "roomId": "mongodbRoomId",
    "checkIn": "2024-06-01",
    "checkOut": "2024-06-05",
    "paymentMethod": "Card"
  }'
```

### Cancel a Booking

```bash
curl -X PUT http://localhost:5000/api/bookings/cancel/mongodbBookingId
```

## 🗄️ MongoDB Schema

### Room Collection

```javascript
{
  roomNumber: Number (unique),
  type: String (Standard/Deluxe/Suite),
  price: Number,
  location: String,
  isAvailable: Boolean,
  description: String,
  timestamps: true
}
```

### Booking Collection

```javascript
{
  bookingId: String (unique, e.g., "BK1234567890"),
  customerName: String,
  customerAddress: String,
  customerEmail: String,
  customerPhone: String,
  roomId: ObjectId (reference to Room),
  roomNumber: Number,
  roomType: String,
  roomPrice: Number,
  location: String,
  checkIn: Date,
  checkOut: Date,
  gst: Number (18% of room price),
  totalAmount: Number,
  paymentMethod: String,
  status: String (Active/Cancelled/Completed),
  timestamps: true
}
```

## 🎨 UI Components

### SearchRooms Component
- Location dropdown filter
- Display available rooms
- Room cards with details
- Search and Show All buttons

### MakeReservation Component
- Customer information form
- Room selection
- Check-in/Check-out dates
- Payment method selection
- Payment summary with GST calculation

### CancelReservation Component
- Search booking by Booking ID
- Confirm cancellation
- Display booking details before cancellation
- Success confirmation

### ViewBookings Component
- Display all bookings
- Filter by status (Active/Cancelled/Completed)
- Show booking statistics
- Display detailed booking information
- Price breakdown with GST

## 🔧 Technologies Used

### Frontend
- React.js 18.2
- React Router DOM 6.18
- Axios for API calls
- CSS3 for styling

### Backend
- Node.js
- Express.js 4.18
- Mongoose (MongoDB ODM)
- CORS for cross-origin requests
- dotenv for environment variables

### Database
- MongoDB (local or MongoDB Atlas)

## 📦 Dependencies

### Backend (package.json)
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

### Frontend (package.json)
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.18.0",
  "axios": "^1.6.0",
  "react-scripts": "5.0.1"
}
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check MongoDB URI in `.env`
- For MongoDB Atlas, whitelist your IP address

### CORS Errors
- Backend CORS is configured for all origins
- If issues persist, update backend `.env` and configure CORS

### Port Already in Use
- Backend (5000): `lsof -ti:5000 | xargs kill -9`
- Frontend (3000): `lsof -ti:3000 | xargs kill -9`

### API Not Responding
- Verify backend server is running
- Check `.env` configuration
- Initialize rooms with: `POST /api/rooms/initialize`

## 💡 Future Enhancements

- User authentication (JWT)
- Email confirmation for bookings
- Payment gateway integration
- Room images and reviews
- Booking history export (PDF)
- Admin dashboard
- Analytics and reporting
- Real-time availability updates

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions, please check the error messages in console or contact the development team.

---

**Created by:** Full Stack Development Team  
**Date:** 2024
=======
# CodeAlpha_tasks-java-hotel-reservation-system

