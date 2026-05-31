import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Room APIs
export const roomAPI = {
  getAllRooms: () => axios.get(`${API_BASE_URL}/rooms`),
  getAvailableRooms: () => axios.get(`${API_BASE_URL}/rooms/available`),
  searchRoomsByLocation: (location) =>
    axios.get(`${API_BASE_URL}/rooms/search`, { params: { location } }),
  getRoomById: (id) => axios.get(`${API_BASE_URL}/rooms/${id}`),
  initializeRooms: () => axios.post(`${API_BASE_URL}/rooms/initialize`),
};

// Booking APIs
export const bookingAPI = {
  makeReservation: (bookingData) =>
    axios.post(`${API_BASE_URL}/bookings/make`, bookingData),
  getAllBookings: () => axios.get(`${API_BASE_URL}/bookings`),
  getActiveBookings: () => axios.get(`${API_BASE_URL}/bookings/active`),
  getBookingById: (id) => axios.get(`${API_BASE_URL}/bookings/${id}`),
  getBookingByBookingId: (bookingId) =>
    axios.get(`${API_BASE_URL}/bookings/by-id/${bookingId}`),
  cancelReservation: (id) =>
    axios.put(`${API_BASE_URL}/bookings/cancel/${id}`),
};

const api = {
  roomAPI,
  bookingAPI,
};

export default api;
