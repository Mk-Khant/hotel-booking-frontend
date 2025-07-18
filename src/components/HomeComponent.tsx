import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { GiBeerBottle } from "react-icons/gi";
import { IoWifi } from "react-icons/io5";
import { LuSquareParking } from "react-icons/lu";
import { TbAirConditioningDisabled } from "react-icons/tb";
import type { RoomDto } from "../model/room.dto";
import { getAllRoomsApiCall, searchRoomsByNameApiCall } from "../service/RoomService";

export default function HomeComponent() {
  const navigate = useNavigate();
  const [roomDetails, setRoomDetails] = useState<RoomDto[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showRooms, setShowRooms] = useState<boolean>(false); // New state to control room display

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
        setShowRooms(true); 
      } catch (err) {
        console.error("Error searching rooms:", err);
        setRoomDetails([]); 
        setShowRooms(true); 
      }
    } else {
      fetchRooms(); 
      setShowRooms(true); 
    }
  };

  const bookingHandler = (roomId?: number) => {
    console.log("Navigating to booking with roomId:", roomId);
    navigate(`/booking/${roomId}`);
  };

  return (
    <>
      <div className="h-100 bg-[url('/images/hotel1.jpg')] bg-contain bg-center flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold">
            Welcome to <span className="text-[#3b82f6]">Cloudy Hotel</span>
          </h1>
          <p className="mt-2 font-semibold text-lg">Luxury & Compose</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mt-8 flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="mt-4 flex justify-center items-center space-x-4">
            <input
              type="text"
              className="input input-bordered border-2 border-blue-500 focus:border-blue-700 focus:outline-none w-4xl" // Changed back to w-48 (192px) as w-6xl is invalid
              placeholder="Enter Room Name(eg.Single Room,Double Room,Suite Room,Family Room etc.)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="btn bg-[#3b82f6] text-white"
              onClick={handleSearch}
            >
              Search Rooms
            </button>
          </div>
        </div>

        {showRooms && (
          <div className="mt-12">
            <h2 className="text-3xl font-extrabold text-center text-[#3b82f6] mb-8 tracking-tight">
              Available Rooms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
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
        )}

        <div className="mt-12">
          <h2 className="text-3xl font-extrabold text-center text-[#3b82f6] mb-8 tracking-tight">
            Our Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col items-center bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="bg-teal-100 rounded-full p-3 mb-4">
                <TbAirConditioningDisabled size={32} className="text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Air Conditioning
              </h3>
              <p className="text-gray-500 text-center text-sm">
                Individually controlled air conditioning for your comfort.
              </p>
            </div>
            <div className="flex flex-col items-center bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="bg-orange-100 rounded-full p-3 mb-4">
                <GiBeerBottle size={32} className="text-orange-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Mini Bar
              </h3>
              <p className="text-gray-500 text-center text-sm">
                Curated mini bar selection in every room.
              </p>
            </div>
            <div className="flex flex-col items-center bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="bg-blue-100 rounded-full p-3 mb-4">
                <LuSquareParking size={32} className="text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Parking
              </h3>
              <p className="text-gray-500 text-center text-sm">
                Secure on-site parking for all guests.
              </p>
            </div>
            <div className="flex flex-col items-center bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform">
              <div className="bg-green-100 rounded-full p-3 mb-4">
                <IoWifi size={32} className="text-green-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">WiFi</h3>
              <p className="text-gray-500 text-center text-sm">
                Complimentary high-speed Wi-Fi throughout the hotel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}