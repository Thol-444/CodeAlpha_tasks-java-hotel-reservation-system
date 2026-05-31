import React, { useState } from 'react';
import { bookingAPI } from '../services/api';
import '../styles/CancelReservation.css';

const CancelReservation = () => {
  const [bookingId, setBookingId] = useState('');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [step, setStep] = useState('search'); // 'search', 'confirm', 'done'

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!bookingId.trim()) {
      setError('Please enter a Booking ID');
      return;
    }

    try {
      setLoading(true);
      const response = await bookingAPI.getBookingByBookingId(bookingId);
      setBooking(response.data.data);
      setStep('confirm');
    } catch (err) {
      setError('Booking not found');
      console.error(err);
      setBooking(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    try {
      setLoading(true);
      const response = await bookingAPI.cancelReservation(booking._id);
      setSuccess(response.data.message);
      setStep('done');
      setBookingId('');
      setBooking(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel booking');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep('search');
    setBookingId('');
    setBooking(null);
    setError('');
    setSuccess('');
  };

  return (
    <div className="cancel-container">
      <h2>❌ Cancel Reservation</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {step === 'search' && (
        <form onSubmit={handleSearch} className="cancel-form">
          <div className="form-group">
            <label htmlFor="bookingId">
              Enter Booking ID <span className="required">*</span>
            </label>
            <input
              type="text"
              id="bookingId"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="e.g., BK1234567890"
              className="form-control"
              required
            />
            <small>Your booking ID starts with 'BK'</small>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search Booking'}
          </button>
        </form>
      )}

      {step === 'confirm' && booking && (
        <div className="booking-details">
          <h3>📋 Booking Details</h3>
          <div className="details-card">
            <div className="detail-row">
              <span className="label">Booking ID:</span>
              <span className="value">{booking.bookingId}</span>
            </div>
            <div className="detail-row">
              <span className="label">Customer Name:</span>
              <span className="value">{booking.customerName}</span>
            </div>
            <div className="detail-row">
              <span className="label">Room:</span>
              <span className="value">
                {booking.roomNumber} ({booking.roomType})
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Location:</span>
              <span className="value">{booking.location}</span>
            </div>
            <div className="detail-row">
              <span className="label">Check-in:</span>
              <span className="value">
                {new Date(booking.checkIn).toLocaleDateString()}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Check-out:</span>
              <span className="value">
                {new Date(booking.checkOut).toLocaleDateString()}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Total Amount:</span>
              <span className="value">₹{booking.totalAmount.toLocaleString()}</span>
            </div>
            <div className="detail-row">
              <span className="label">Status:</span>
              <span className={`status status-${booking.status.toLowerCase()}`}>
                {booking.status}
              </span>
            </div>
          </div>

          <div className="confirmation-message">
            <p>
              ⚠️ <strong>Are you sure you want to cancel this booking?</strong>
            </p>
            <p>This action cannot be undone.</p>
          </div>

          <div className="button-group">
            <button
              className="btn btn-danger"
              onClick={handleCancel}
              disabled={loading}
            >
              {loading ? 'Cancelling...' : 'Yes, Cancel Booking'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={handleReset}
              disabled={loading}
            >
              No, Go Back
            </button>
          </div>
        </div>
      )}

      {step === 'done' && (
        <div className="success-message">
          <div className="checkmark">✅</div>
          <h3>Booking Cancelled Successfully</h3>
          <p>Your booking has been cancelled and the room is now available.</p>
          <button className="btn btn-primary" onClick={handleReset}>
            Cancel Another Booking
          </button>
        </div>
      )}
    </div>
  );
};

export default CancelReservation;
