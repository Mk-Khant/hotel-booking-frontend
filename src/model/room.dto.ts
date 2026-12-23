

export type RoomDto ={
    roomId?:number;
    roomName:string;
    roomDescription:string;
    fees:number;
    totalRooms?:number;
    maxGuests?:number;
    availableRooms?:number | null;
    imageBase64:string;
}
