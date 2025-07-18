

export type BookingDto ={
    bookingId?:number;
    customerName:string;
    roomName:string;
    checkInDate:Date;
    checkOutDate:Date;
    imageBase64:string;
    status: string;
}
