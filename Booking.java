class Booking {
    int bookingId;
    String customerName;
    String customerAddress;
    Room room;
    String checkIn;
    String checkOut;
    double totalAmount;
    
    Booking(int id, String name, 
            String address, Room room,
            String checkIn, String checkOut) {
        this.bookingId = id;
        this.customerName = name;
        this.customerAddress = address;
        this.room = room;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.totalAmount = room.price * 1.18;
    }
}