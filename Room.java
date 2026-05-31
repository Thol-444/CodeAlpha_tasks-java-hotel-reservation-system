class Room{
    int roomNumber;
    String type;
    double price;
    boolean isAvailable;
    String location;

    Room(int roomNumber, String type, double price,String location){
        this.roomNumber = roomNumber;
        this.type = type;
        this.price = price;
        this.location = location;
        this.isAvailable = true;
    }  
    void display(){
        System.out.println(roomNumber + "| " + type + "| Rs." + price + "| " + location);
    } 
}