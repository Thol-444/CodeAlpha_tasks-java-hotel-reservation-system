const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ['Standard', 'Deluxe', 'Suite'],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      enum: [
        'Ranga Reddy',
        'Banjara Hills',
        'Madhapur',
        'Falaknuma',
        'Hitech City',
      ],
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);
