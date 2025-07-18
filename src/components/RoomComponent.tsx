import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { RoomDto } from "../model/room.dto";
import { getAllRoomsApiCall, searchRoomsByNameApiCall } from "../service/RoomService";

export default function RoomComponent() {
    const navigate = useNavigate();
    const [roomDetails, setRoomDetails] = useState<RoomDto[]>([]);
    const [searchQuery, setSearchQuery] = useState<string>(""); // Room name search query

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        try {
            const res = await getAllRoomsApiCall();
            setRoomDetails(res.data);
        } catch (err) {
            console.error("Error fetching rooms:", err);
        }
    };

    const handleSearch = async () => {
        if (searchQuery.trim()) {
            try {
                const res = await searchRoomsByNameApiCall(searchQuery);
                setRoomDetails(res.data);
            } catch (err) {
                console.error("Error searching rooms:", err);
                setRoomDetails([]); 
            }
        } else {
            fetchRooms(); 
        }
    };

    const bookingHandler = (roomId?: number) => {
        console.log("Navigating to booking with roomId:", roomId);
        navigate(`/booking/${roomId}`);
    };

    return (
        <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
            <div className="container mx-auto p-6">
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-extrabold text-center text-[#3b82f6] mb-8 tracking-tight">All Rooms</h2>
                    <div className="mt-4 flex justify-center items-center space-x-4">
                        <input
                            type="text"
                            className="input input-bordered w-48"
                            placeholder="Enter Room Name"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="btn bg-[#3b82f6] text-white"
                        >
                            Search Rooms
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {roomDetails && roomDetails.length > 0 ? (
                        roomDetails.map((room) => (
                            <div
                                key={room.roomId}
                                className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row"
                            >
                                <img
                                    src={`data:image/jpeg;base64,${room.imageBase64}`}
                                    alt={room.roomName}
                                    className="md:w-48 w-full h-40 object-cover"
                                />
                                <div className="p-6 flex flex-col justify-between flex-1">
                                    <div>
                                        <h3 className="text-xl font-semibold text-teal-700 mb-2">{room.roomName}</h3>
                                        <p className="text-gray-700 mb-1">
                                            <span className="font-medium">Price:</span> ${room.fees}/night
                                        </p>
                                        <p className="text-gray-500 text-sm mb-4">{room.roomDescription}</p>
                                    </div>
                                    <button
                                        type="button"
                                        className="mt-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 overflow-hidden transition-transform hover:scale-105 text-white rounded shadow"
                                        onClick={() => bookingHandler(room.roomId)}
                                    >
                                        View / Book Now
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center col-span-2 text-gray-500">No rooms available</div>
                    )}
                </div>
            </div>
        </form>
    );
}