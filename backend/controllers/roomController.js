const Room = require('../models/Room');

// Get all rooms
exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.status(200).json({
      success: true,
      data: rooms,
      message: 'Rooms fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search rooms by location
exports.searchRoomsByLocation = async (req, res) => {
  try {
    const { location } = req.query;

    if (!location) {
      return res.status(400).json({
        success: false,
        message: 'Location is required',
      });
    }

    const rooms = await Room.find({
      location: location,
      isAvailable: true,
    });

    res.status(200).json({
      success: true,
      data: rooms,
      message: `Available rooms in ${location}`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get available rooms
exports.getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isAvailable: true });
    res.status(200).json({
      success: true,
      data: rooms,
      message: 'Available rooms fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get room by ID
exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found',
      });
    }

    res.status(200).json({
      success: true,
      data: room,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Initialize rooms (seed database)
exports.initializeRooms = async (req, res) => {
  try {
    const existingRooms = await Room.countDocuments();

    if (existingRooms > 0) {
      return res.status(200).json({
        success: true,
        message: 'Rooms already exist in database',
      });
    }

    const initialRooms = [
      {
        roomNumber: 101,
        type: 'Standard',
        price: 2500,
        location: 'Ranga Reddy',
        description: 'Standard room with basic amenities',
      },
      {
        roomNumber: 102,
        type: 'Deluxe',
        price: 4500,
        location: 'Banjara Hills',
        description: 'Deluxe room with premium amenities',
      },
      {
        roomNumber: 103,
        type: 'Suite',
        price: 8000,
        location: 'Madhapur',
        description: 'Luxury suite with top-class amenities',
      },
      {
        roomNumber: 104,
        type: 'Standard',
        price: 2500,
        location: 'Falaknuma',
        description: 'Standard room with basic amenities',
      },
      {
        roomNumber: 105,
        type: 'Deluxe',
        price: 4500,
        location: 'Hitech City',
        description: 'Deluxe room with premium amenities',
      },
      {
        roomNumber: 201,
        type: 'Standard',
        price: 2500,
        location: 'Ranga Reddy',
        description: 'Standard room with basic amenities',
      },
      {
        roomNumber: 202,
        type: 'Suite',
        price: 8000,
        location: 'Banjara Hills',
        description: 'Luxury suite with top-class amenities',
      },
      {
        roomNumber: 203,
        type: 'Deluxe',
        price: 4500,
        location: 'Madhapur',
        description: 'Deluxe room with premium amenities',
      },
    ];

    const createdRooms = await Room.insertMany(initialRooms);

    res.status(201).json({
      success: true,
      data: createdRooms,
      message: `${createdRooms.length} rooms initialized successfully`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
