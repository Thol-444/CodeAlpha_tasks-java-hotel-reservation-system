import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SearchRooms from './components/SearchRooms';
import MakeReservation from './components/MakeReservation';
import CancelReservation from './components/CancelReservation';
import ViewBookings from './components/ViewBookings';
import './styles/index.css';

function App() {
  const [activeNav, setActiveNav] = useState('home');

  return (
    <Router>
      <div className="app">
        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-logo">
              🏨 Hotel Reservation System
            </div>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link
                  to="/"
                  className={`nav-link ${activeNav === 'home' ? 'active' : ''}`}
                  onClick={() => setActiveNav('home')}
                >
                  🏠 Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/search"
                  className={`nav-link ${activeNav === 'search' ? 'active' : ''}`}
                  onClick={() => setActiveNav('search')}
                >
                  🔍 Search Rooms
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/reserve"
                  className={`nav-link ${activeNav === 'reserve' ? 'active' : ''}`}
                  onClick={() => setActiveNav('reserve')}
                >
                  📝 Make Reservation
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/cancel"
                  className={`nav-link ${activeNav === 'cancel' ? 'active' : ''}`}
                  onClick={() => setActiveNav('cancel')}
                >
                  ❌ Cancel Booking
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/bookings"
                  className={`nav-link ${activeNav === 'bookings' ? 'active' : ''}`}
                  onClick={() => setActiveNav('bookings')}
                >
                  📅 View Bookings
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchRooms />} />
            <Route path="/reserve" element={<MakeReservation />} />
            <Route path="/cancel" element={<CancelReservation />} />
            <Route path="/bookings" element={<ViewBookings />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>
            © 2024 Hotel Reservation System | Built with React + Node.js +
            MongoDB
          </p>
        </footer>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Hotel Reservation System</h1>
        <p>Book your perfect room at your preferred location</p>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Search Rooms</h3>
          <p>Find available rooms at your preferred location</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Make Reservation</h3>
          <p>Book your room with just a few clicks</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Easy Payment</h3>
          <p>Multiple payment options with GST calculation</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">❌</div>
          <h3>Cancel Anytime</h3>
          <p>Cancel your booking whenever needed</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📅</div>
          <h3>View Bookings</h3>
          <p>Track all your bookings and reservations</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🏨</div>
          <h3>Premium Rooms</h3>
          <p>Standard, Deluxe, and Suite options</p>
        </div>
      </div>

      <div className="room-types">
        <h2>Our Room Types</h2>
        <div className="room-types-grid">
          <div className="room-type">
            <h4>Standard Room</h4>
            <p className="price">₹2,500/night</p>
            <p>Basic amenities for comfortable stay</p>
          </div>
          <div className="room-type">
            <h4>Deluxe Room</h4>
            <p className="price">₹4,500/night</p>
            <p>Premium amenities with modern comfort</p>
          </div>
          <div className="room-type">
            <h4>Suite</h4>
            <p className="price">₹8,000/night</p>
            <p>Luxury accommodation with premium services</p>
          </div>
        </div>
      </div>

      <div className="locations">
        <h2>Available Locations</h2>
        <div className="locations-grid">
          <div className="location">📍 Ranga Reddy</div>
          <div className="location">📍 Banjara Hills</div>
          <div className="location">📍 Madhapur</div>
          <div className="location">📍 Falaknuma</div>
          <div className="location">📍 Hitech City</div>
        </div>
      </div>
    </div>
  );
}

export default App;
