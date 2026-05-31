import React, { useState, useEffect } from 'react';
import { roomAPI } from '../services/api';
import '../styles/SearchRooms.css';

const SearchRooms = () => {
  const [location, setLocation] = useState('');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const locations = [
    'Ranga Reddy',
    'Banjara Hills',
    'Madhapur',
    'Falaknuma',
    'Hitech City',
  ];

  useEffect(() => {
    fetchAllRooms();
  }, []);

  const fetchAllRooms = async () => {
    try {
      setLoading(true);
      const response = await roomAPI.getAllRooms();
      setRooms(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch rooms');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!location) {
      setError('Please select a location');
      return;
    }

    try {
      setLoading(true);
      const response = await roomAPI.searchRoomsByLocation(location);
      setRooms(response.data.data);
      setError(
        response.data.data.length === 0
          ? 'No available rooms in this location'
          : ''
      );
    } catch (err) {
      setError('Failed to search rooms');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <h2>🔍 Search Available Rooms</h2>

      <form onSubmit={handleSearch} className="search-form">
        <div className="form-group">
          <label htmlFor="location">Select Location:</label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="form-control"
          >
            <option value="">Choose a location...</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={fetchAllRooms}>
          Show All Rooms
        </button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {rooms.length > 0 ? (
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room._id} className="room-card">
              <div className="room-header">
                <h3>Room {room.roomNumber}</h3>
                <span className={`badge ${room.isAvailable ? 'available' : 'unavailable'}`}>
                  {room.isAvailable ? '✓ Available' : '✗ Unavailable'}
                </span>
              </div>
              <div className="room-details">
                <p>
                  <strong>Type:</strong> {room.type}
                </p>
                <p>
                  <strong>Location:</strong> {room.location}
                </p>
                <p>
                  <strong>Price:</strong> ₹{room.price.toLocaleString()}/night
                </p>
                {room.description && (
                  <p>
                    <strong>Description:</strong> {room.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        !loading && <p className="no-rooms">No rooms to display</p>
      )}

      {loading && <p className="loading">Loading rooms...</p>}
    </div>
  );
};

export default SearchRooms;
