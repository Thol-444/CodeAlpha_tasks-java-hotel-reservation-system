import java.util.*;

public class HotelReservation {
    
    static ArrayList<Room> rooms = new ArrayList<>();
    static ArrayList<Booking> bookings = new ArrayList<>();
    static int bookingCounter = 1;
    
    // Add some sample rooms
    static void initializeRooms() {
        rooms.add(new Room(101, "Standard", 
                  2500, "Ranga Reddy"));
        rooms.add(new Room(102, "Deluxe", 
                  4500, "Banjara Hills"));
        rooms.add(new Room(103, "Suite", 
                  8000, "Madhapur"));
        rooms.add(new Room(104, "Standard", 
                  2500, "Falaknuma"));
        rooms.add(new Room(105, "Deluxe", 
                  4500, "Hitech City"));
    }
    
    // Search available rooms by location
    static void searchRooms(Scanner sc) {
        System.out.println("\n--- Available Locations ---");
        System.out.println("1. Ranga Reddy");
        System.out.println("2. Banjara Hills");
        System.out.println("3. Madhapur");
        System.out.println("4. Falaknuma");
        System.out.println("5. Hitech City");
        System.out.print("Choose location: ");
        
        int choice = sc.nextInt();
        sc.nextLine();
        
        String[] locations = {"", "Ranga Reddy", 
            "Banjara Hills", "Madhapur", 
            "Falaknuma", "Hitech City"};
        
        if(choice >= 1 && choice <= 5) {
            String selected = locations[choice];
            System.out.println("\nRooms in " 
                               + selected + ":");
            boolean found = false;
            for(Room r : rooms) {
                if(r.location.equals(selected) 
                   && r.isAvailable) {
                    r.display();
                    found = true;
                }
            }
            if(!found) {
                System.out.println(
                    "No rooms available here.");
            }
        }
    }
    
    // Make a reservation
    static void makeReservation(Scanner sc) {
        System.out.print("\nEnter your name: ");
        String name = sc.nextLine();
        System.out.print("Enter address: ");
        String address = sc.nextLine();
        System.out.print("Enter room number: ");
        int roomNum = sc.nextInt();
        sc.nextLine();
        
        Room selectedRoom = null;
        for(Room r : rooms) {
            if(r.roomNumber == roomNum 
               && r.isAvailable) {
                selectedRoom = r;
                break;
            }
        }
        
        if(selectedRoom == null) {
            System.out.println(
                "Room not available!");
            return;
        }
        
        System.out.print("Check-in date: ");
        String checkIn = sc.nextLine();
        System.out.print("Check-out date: ");
        String checkOut = sc.nextLine();
        
        // Payment
        System.out.println("\n--- Payment ---");
        System.out.println("Room price: Rs." 
                           + selectedRoom.price);
        double gst = selectedRoom.price * 0.18;
        double total = selectedRoom.price + gst;
        System.out.println("GST (18%): Rs." + gst);
        System.out.println("Total: Rs." + total);
        System.out.println("1. UPI  2. Card  3. Cash");
        System.out.print("Choose payment: ");
        int payment = sc.nextInt();
        sc.nextLine();
        
        // Confirm booking
        Booking b = new Booking(bookingCounter++,
            name, address, selectedRoom, 
            checkIn, checkOut);
        bookings.add(b);
        selectedRoom.isAvailable = false;
        
        System.out.println("\n✅ Booking Confirmed!");
        System.out.println("Booking ID: " 
                           + b.bookingId);
        System.out.println("Name: " + name);
        System.out.println("Room: " 
                        + selectedRoom.roomNumber);
        System.out.println("Total Paid: Rs." + total);
    }
    
    // Cancel reservation
    static void cancelReservation(Scanner sc) {
        System.out.print("Enter Booking ID: ");
        int id = sc.nextInt();
        sc.nextLine();
        
        Booking toCancel = null;
        for(Booking b : bookings) {
            if(b.bookingId == id) {
                toCancel = b;
                break;
            }
        }
        
        if(toCancel == null) {
            System.out.println("Booking not found!");
            return;
        }
        
        toCancel.room.isAvailable = true;
        bookings.remove(toCancel);
        System.out.println("Booking " + id 
                           + " cancelled.");
    }
    
    // View all bookings
    static void viewBookings() {
        if(bookings.isEmpty()) {
            System.out.println("No bookings yet.");
            return;
        }
        System.out.println("\n--- All Bookings ---");
        for(Booking b : bookings) {
            System.out.println("ID: " + b.bookingId
            + " | " + b.customerName
            + " | Room: " + b.room.roomNumber
            + " | Check-in: " + b.checkIn
            + " | Total: Rs." + b.totalAmount);
        }
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        initializeRooms();
        
        while(true) {
            System.out.println(
                "\n=== Hotel Reservation System ===");
            System.out.println("1. Search Rooms");
            System.out.println("2. Make Reservation");
            System.out.println("3. Cancel Reservation");
            System.out.println("4. View Bookings");
            System.out.println("5. Exit");
            System.out.print("Choose: ");
            
            int choice = sc.nextInt();
            sc.nextLine();
            
            if(choice == 1) searchRooms(sc);
            else if(choice == 2) makeReservation(sc);
            else if(choice == 3) cancelReservation(sc);
            else if(choice == 4) viewBookings();
            else if(choice == 5) {
                System.out.println("Thank you!");
                break;
            }
        }
        sc.close();
    }
}