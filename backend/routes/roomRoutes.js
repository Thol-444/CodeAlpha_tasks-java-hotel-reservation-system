const express = require('express');
const roomController = require('../controllers/roomController');

const router = express.Router();

// Initialize rooms (seed database)
router.post('/initialize', roomController.initializeRooms);

// Get all rooms
router.get('/', roomController.getAllRooms);

// Get available rooms
router.get('/available', roomController.getAvailableRooms);

// Search rooms by location
router.get('/search', roomController.searchRoomsByLocation);

// Get room by ID
router.get('/:id', roomController.getRoomById);

module.exports = router;
