# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Health Check

### Health Status
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "✅ Hotel Reservation API is running"
}
```

---

## Room Endpoints

### 1. Initialize Rooms (Seed Database)
```http
POST /rooms/initialize
```

Initializes 8 sample rooms in the database.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d5ec49f1b2c72a0c6b4b8e",
      "roomNumber": 101,
      "type": "Standard",
      "price": 2500,
      "location": "Ranga Reddy",
      "isAvailable": true,
      "description": "Standard room with basic amenities",
      "createdAt": "2024-05-23T10:30:00.000Z",
      "updatedAt": "2024-05-23T10:30:00.000Z"
    }
  ],
  "message": "8 rooms initialized successfully"
}
```

### 2. Get All Rooms
```http
GET /rooms
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d5ec49f1b2c72a0c6b4b8e",
      "roomNumber": 101,
      "type": "Standard",
      "price": 2500,
      "location": "Ranga Reddy",
      "isAvailable": true,
      "description": "Standard room with basic amenities"
    }
  ],
  "message": "Rooms fetched successfully"
}
```

### 3. Get Available Rooms
```http
GET /rooms/available
```

Returns only rooms with `isAvailable: true`.

**Response:** Same as above with only available rooms

### 4. Search Rooms by Location
```http
GET /rooms/search?location=Ranga Reddy
```

**Query Parameters:**
- `location` (required): Location name (Ranga Reddy, Banjara Hills, Madhapur, Falaknuma, Hitech City)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d5ec49f1b2c72a0c6b4b8e",
      "roomNumber": 101,
      "type": "Standard",
      "price": 2500,
      "location": "Ranga Reddy",
      "isAvailable": true
    }
  ],
  "message": "Available rooms in Ranga Reddy"
}
```

### 5. Get Room by ID
```http
GET /rooms/:id
```

**Path Parameters:**
- `id` (required): MongoDB Room ID

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f1b2c72a0c6b4b8e",
    "roomNumber": 101,
    "type": "Standard",
    "price": 2500,
    "location": "Ranga Reddy",
    "isAvailable": true
  }
}
```

---

## Booking Endpoints

### 1. Make a Reservation
```http
POST /bookings/make
```

Creates a new booking and marks the room as unavailable.

**Request Body:**
```json
{
  "customerName": "John Doe",
  "customerAddress": "123 Main Street",
  "customerEmail": "john@example.com",
  "customerPhone": "9876543210",
  "roomId": "60d5ec49f1b2c72a0c6b4b8e",
  "checkIn": "2024-06-01",
  "checkOut": "2024-06-05",
  "paymentMethod": "Card"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f1b2c72a0c6b4b90",
    "bookingId": "BK1716451400000",
    "customerName": "John Doe",
    "customerAddress": "123 Main Street",
    "customerEmail": "john@example.com",
    "customerPhone": "9876543210",
    "roomNumber": 101,
    "roomType": "Standard",
    "roomPrice": 2500,
    "location": "Ranga Reddy",
    "checkIn": "2024-06-01T00:00:00.000Z",
    "checkOut": "2024-06-05T00:00:00.000Z",
    "gst": 450,
    "totalAmount": 2950,
    "paymentMethod": "Card",
    "status": "Active"
  },
  "message": "✅ Booking confirmed successfully!"
}
```

**Validation Rules:**
- All required fields must be provided
- Room must exist and be available
- Check-out date must be after check-in date
- Payment method must be one of: UPI, Card, Cash, Net Banking

### 2. Get All Bookings
```http
GET /bookings
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d5ec49f1b2c72a0c6b4b90",
      "bookingId": "BK1716451400000",
      "customerName": "John Doe",
      "roomNumber": 101,
      "roomType": "Standard",
      "totalAmount": 2950,
      "status": "Active",
      "checkIn": "2024-06-01T00:00:00.000Z",
      "checkOut": "2024-06-05T00:00:00.000Z"
    }
  ],
  "message": "Bookings fetched successfully"
}
```

### 3. Get Active Bookings
```http
GET /bookings/active
```

Returns only bookings with `status: Active`.

**Response:** Same format as above with only active bookings

### 4. Get Booking by MongoDB ID
```http
GET /bookings/:id
```

**Path Parameters:**
- `id` (required): MongoDB Booking ID

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f1b2c72a0c6b4b90",
    "bookingId": "BK1716451400000",
    "customerName": "John Doe",
    "customerAddress": "123 Main Street",
    "customerEmail": "john@example.com",
    "customerPhone": "9876543210",
    "roomId": "60d5ec49f1b2c72a0c6b4b8e",
    "roomNumber": 101,
    "roomType": "Standard",
    "roomPrice": 2500,
    "location": "Ranga Reddy",
    "checkIn": "2024-06-01T00:00:00.000Z",
    "checkOut": "2024-06-05T00:00:00.000Z",
    "gst": 450,
    "totalAmount": 2950,
    "paymentMethod": "Card",
    "status": "Active",
    "createdAt": "2024-05-23T10:30:00.000Z"
  }
}
```

### 5. Get Booking by Booking ID
```http
GET /bookings/by-id/:bookingId
```

**Path Parameters:**
- `bookingId` (required): Booking ID (e.g., BK1716451400000)

**Response:** Same as above

### 6. Cancel Reservation
```http
PUT /bookings/cancel/:id
```

Cancels a booking and marks the room as available.

**Path Parameters:**
- `id` (required): MongoDB Booking ID

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49f1b2c72a0c6b4b90",
    "bookingId": "BK1716451400000",
    "status": "Cancelled",
    "totalAmount": 2950
  },
  "message": "Booking BK1716451400000 cancelled successfully!"
}
```

**Validation Rules:**
- Booking must exist
- Cannot cancel already cancelled bookings
- Room is automatically marked as available

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Booking not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error",
  "error": "Error details here"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

---

## cURL Examples

### Search Rooms by Location
```bash
curl -X GET "http://localhost:5000/api/rooms/search?location=Ranga%20Reddy"
```

### Make a Booking
```bash
curl -X POST "http://localhost:5000/api/bookings/make" \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerAddress": "123 Main Street",
    "customerEmail": "john@example.com",
    "customerPhone": "9876543210",
    "roomId": "60d5ec49f1b2c72a0c6b4b8e",
    "checkIn": "2024-06-01",
    "checkOut": "2024-06-05",
    "paymentMethod": "Card"
  }'
```

### Get All Bookings
```bash
curl -X GET "http://localhost:5000/api/bookings"
```

### Cancel a Booking
```bash
curl -X PUT "http://localhost:5000/api/bookings/cancel/60d5ec49f1b2c72a0c6b4b90"
```

---

## Response Time

Average response times:
- GET requests: 50-100ms
- POST requests: 100-200ms
- PUT requests: 100-200ms

---

For more information, refer to the main README.md file.
