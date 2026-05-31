const express = require('express');
const bookingController = require('../controllers/bookingController');

const router = express.Router();

// Make a reservation
router.post('/make', bookingController.makeReservation);

// Get all bookings
router.get('/', bookingController.getAllBookings);

// Get active bookings
router.get('/active', bookingController.getActiveBookings);

// Get booking by Booking ID
router.get('/by-id/:bookingId', bookingController.getBookingByBookingId);

// Get booking by MongoDB ID
router.get('/:id', bookingController.getBookingById);

// Cancel reservation
router.put('/cancel/:id', bookingController.cancelReservation);

module.exports = router;
