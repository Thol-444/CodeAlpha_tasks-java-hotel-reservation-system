const Booking = require('../models/Booking');
const Room = require('../models/Room');

// Generate unique booking ID
const generateBookingId = () => {
  return 'BK' + Date.now();
};

// Make a reservation
exports.makeReservation = async (req, res) => {
  try {
    const {
      customerName,
      customerAddress,
      customerEmail,
      customerPhone,
      roomId,
      checkIn,
      checkOut,
      paymentMethod,
    } = req.body;

    // Validate required fields
    if (
      !customerName ||
      !customerAddress ||
      !roomId ||
      !checkIn ||
      !checkOut ||
      !paymentMethod
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check if room exists and is available
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found',
      });
    }

    if (!room.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Room is not available',
      });
    }

    // Calculate GST (18%)
    const gst = room.price * 0.18;
    const totalAmount = room.price + gst;

    // Create booking
    const booking = new Booking({
      bookingId: generateBookingId(),
      customerName,
      customerAddress,
      customerEmail,
      customerPhone,
      roomId,
      roomNumber: room.roomNumber,
      roomType: room.type,
      roomPrice: room.price,
      location: room.location,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      gst,
      totalAmount,
      paymentMethod,
    });

    // Save booking
    const savedBooking = await booking.save();

    // Mark room as unavailable
    room.isAvailable = false;
    await room.save();

    res.status(201).json({
      success: true,
      data: savedBooking,
      message: '✅ Booking confirmed successfully!',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('roomId');
    res.status(200).json({
      success: true,
      data: bookings,
      message: 'Bookings fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('roomId');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get booking by Booking ID
exports.getBookingByBookingId = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findOne({ bookingId }).populate('roomId');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel reservation
exports.cancelReservation = async (req, res) => {
  try {
    const { id } = req.params;

    // Find booking
    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled',
      });
    }

    // Update booking status
    booking.status = 'Cancelled';
    await booking.save();

    // Mark room as available
    const room = await Room.findById(booking.roomId);
    if (room) {
      room.isAvailable = true;
      await room.save();
    }

    res.status(200).json({
      success: true,
      data: booking,
      message: `Booking ${booking.bookingId} cancelled successfully!`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get active bookings
exports.getActiveBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ status: 'Active' }).populate(
      'roomId'
    );
    res.status(200).json({
      success: true,
      data: bookings,
      message: 'Active bookings fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
