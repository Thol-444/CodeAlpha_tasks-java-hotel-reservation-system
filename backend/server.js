require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '✅ Hotel Reservation API is running',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server error',
    error: err.message,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/rooms`);
  console.log(`   GET  http://localhost:${PORT}/api/rooms/available`);
  console.log(`   GET  http://localhost:${PORT}/api/rooms/search?location=Ranga Reddy`);
  console.log(`   POST http://localhost:${PORT}/api/bookings/make`);
  console.log(`   GET  http://localhost:${PORT}/api/bookings`);
  console.log(`   PUT  http://localhost:${PORT}/api/bookings/cancel/:id`);
  console.log(`   POST http://localhost:${PORT}/api/rooms/initialize`);
});

module.exports = app;
