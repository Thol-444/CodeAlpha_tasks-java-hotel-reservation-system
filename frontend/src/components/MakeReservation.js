import React, { useState, useEffect } from 'react';
import { roomAPI, bookingAPI } from '../services/api';
import '../styles/MakeReservation.css';

const MakeReservation = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerAddress: '',
    customerEmail: '',
    customerPhone: '',
    roomId: '',
    checkIn: '',
    checkOut: '',
    paymentMethod: 'UPI',
  });

  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchAvailableRooms();
  }, []);

  const fetchAvailableRooms = async () => {
    try {
      const response = await roomAPI.getAvailableRooms();
      setRooms(response.data.data);
    } catch (err) {
      setError('Failed to fetch available rooms');
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'roomId') {
      const room = rooms.find((r) => r._id === value);
      setSelectedRoom(room);
    }
  };

  const calculateTotalAmount = () => {
    if (!selectedRoom || !formData.checkIn || !formData.checkOut) {
      return 0;
    }

    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    if (nights <= 0) return 0;

    const roomPrice = selectedRoom.price * nights;
    const gst = roomPrice * 0.18;
    return roomPrice + gst;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !formData.customerName ||
      !formData.customerAddress ||
      !formData.roomId ||
      !formData.checkIn ||
      !formData.checkOut ||
      !formData.paymentMethod
    ) {
      setError('Please fill all required fields');
      return;
    }

    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);

    if (checkOut <= checkIn) {
      setError('Check-out date must be after check-in date');
      return;
    }

    try {
      setLoading(true);
      const response = await bookingAPI.makeReservation({
        ...formData,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
      });

      setSuccess(response.data.message);
      setFormData({
        customerName: '',
        customerAddress: '',
        customerEmail: '',
        customerPhone: '',
        roomId: '',
        checkIn: '',
        checkOut: '',
        paymentMethod: 'UPI',
      });
      setSelectedRoom(null);
      fetchAvailableRooms();

      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to make reservation');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = ['UPI', 'Card', 'Cash', 'Net Banking'];
  const totalAmount = calculateTotalAmount();
  const roomPrice = totalAmount / 1.18;
  const gst = totalAmount - roomPrice;

  return (
    <div className="reservation-container">
      <h2>🏨 Make a Reservation</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="reservation-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="customerName">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="customerName"
              name="customerName"
              value={formData.customerName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="customerEmail">Email</label>
            <input
              type="email"
              id="customerEmail"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="form-control"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="customerAddress">
              Address <span className="required">*</span>
            </label>
            <input
              type="text"
              id="customerAddress"
              name="customerAddress"
              value={formData.customerAddress}
              onChange={handleInputChange}
              placeholder="Enter your address"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="customerPhone">Phone</label>
            <input
              type="tel"
              id="customerPhone"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              className="form-control"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="roomId">
            Select Room <span className="required">*</span>
          </label>
          <select
            id="roomId"
            name="roomId"
            value={formData.roomId}
            onChange={handleInputChange}
            className="form-control"
            required
          >
            <option value="">Choose a room...</option>
            {rooms.map((room) => (
              <option key={room._id} value={room._id}>
                Room {room.roomNumber} - {room.type} (₹{room.price}/night) -
                {room.location}
              </option>
            ))}
          </select>
        </div>

        {selectedRoom && (
          <div className="room-info">
            <p>
              <strong>Selected:</strong> Room {selectedRoom.roomNumber} -
              {selectedRoom.type} in {selectedRoom.location}
            </p>
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="checkIn">
              Check-in Date <span className="required">*</span>
            </label>
            <input
              type="date"
              id="checkIn"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkOut">
              Check-out Date <span className="required">*</span>
            </label>
            <input
              type="date"
              id="checkOut"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="paymentMethod">
            Payment Method <span className="required">*</span>
          </label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleInputChange}
            className="form-control"
            required
          >
            {paymentMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        {totalAmount > 0 && (
          <div className="payment-summary">
            <h3>💳 Payment Summary</h3>
            <div className="summary-row">
              <span>Room Price:</span>
              <span>₹{roomPrice.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>GST (18%):</span>
              <span>₹{gst.toLocaleString()}</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-large"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
};

export default MakeReservation;
