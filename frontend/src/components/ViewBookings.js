import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../services/api';
import '../styles/ViewBookings.css';

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, statusFilter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingAPI.getAllBookings();
      setBookings(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterBookings = () => {
    if (statusFilter === 'All') {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(
        bookings.filter((booking) => booking.status === statusFilter)
      );
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Cancelled':
        return 'status-cancelled';
      case 'Completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="bookings-container">
      <h2>📅 All Bookings</h2>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="bookings-controls">
        <div className="filter-group">
          <label htmlFor="statusFilter">Filter by Status:</label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-control"
          >
            <option value="All">All Bookings</option>
            <option value="Active">Active</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="booking-stats">
          <div className="stat">
            <span className="stat-label">Total:</span>
            <span className="stat-value">{bookings.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Active:</span>
            <span className="stat-value">
              {bookings.filter((b) => b.status === 'Active').length}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">Cancelled:</span>
            <span className="stat-value">
              {bookings.filter((b) => b.status === 'Cancelled').length}
            </span>
          </div>
        </div>

        <button className="btn btn-secondary" onClick={fetchBookings}>
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <p className="loading">Loading bookings...</p>
      ) : filteredBookings.length > 0 ? (
        <div className="bookings-list">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="booking-item">
              <div className="booking-header">
                <div className="booking-id-section">
                  <h3>Booking {booking.bookingId}</h3>
                  <span className={`status-badge ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="booking-amount">
                  <span className="label">Total:</span>
                  <span className="amount">
                    ₹{booking.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="booking-body">
                <div className="booking-section">
                  <h4>👤 Customer Information</h4>
                  <p>
                    <strong>Name:</strong> {booking.customerName}
                  </p>
                  <p>
                    <strong>Address:</strong> {booking.customerAddress}
                  </p>
                  {booking.customerEmail && (
                    <p>
                      <strong>Email:</strong> {booking.customerEmail}
                    </p>
                  )}
                  {booking.customerPhone && (
                    <p>
                      <strong>Phone:</strong> {booking.customerPhone}
                    </p>
                  )}
                </div>

                <div className="booking-section">
                  <h4>🏨 Room Information</h4>
                  <p>
                    <strong>Room Number:</strong> {booking.roomNumber}
                  </p>
                  <p>
                    <strong>Room Type:</strong> {booking.roomType}
                  </p>
                  <p>
                    <strong>Location:</strong> {booking.location}
                  </p>
                  <p>
                    <strong>Price/Night:</strong> ₹{booking.roomPrice.toLocaleString()}
                  </p>
                </div>

                <div className="booking-section">
                  <h4>📅 Dates & Payment</h4>
                  <p>
                    <strong>Check-in:</strong>{' '}
                    {new Date(booking.checkIn).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Check-out:</strong>{' '}
                    {new Date(booking.checkOut).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Nights:</strong>{' '}
                    {calculateNights(booking.checkIn, booking.checkOut)}
                  </p>
                  <p>
                    <strong>Payment Method:</strong> {booking.paymentMethod}
                  </p>
                </div>

                <div className="booking-section">
                  <h4>💰 Price Breakdown</h4>
                  <p>
                    <strong>Subtotal:</strong> ₹{booking.roomPrice.toLocaleString()}
                  </p>
                  <p>
                    <strong>GST (18%):</strong> ₹{booking.gst.toLocaleString()}
                  </p>
                  <p className="total">
                    <strong>Total:</strong> ₹{booking.totalAmount.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="booking-footer">
                <small>
                  Booked on:{' '}
                  {new Date(booking.createdAt).toLocaleDateString()}
                </small>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-bookings">No bookings found</p>
      )}
    </div>
  );
};

export default ViewBookings;
