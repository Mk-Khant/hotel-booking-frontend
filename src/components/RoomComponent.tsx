import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { LuSearch } from "react-icons/lu";
import type { RoomDto } from "../model/room.dto";
import { getAllRoomsApiCall, searchRoomsByNameApiCall } from "../service/RoomService";
import RoomCard from "./RoomCard";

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

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  const bookingHandler = (roomId?: number) => {
    navigate(`/booking/${roomId}`);
  };

  return (
    <div>
      {/* Page header */}
      <section className="border-b border-white/10 bg-base-200">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Rooms &amp; suites</p>
          <h1 className="mt-3 font-display text-5xl font-semibold md:text-6xl">Find your room</h1>
          <form
            onSubmit={submitHandler}
            className="mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-full border border-white/10 bg-base-100 p-2 pl-6"
          >
            <LuSearch className="text-base-content/40" />
            <input
              type="text"
              className="w-full bg-transparent text-sm outline-none placeholder:text-base-content/30"
              placeholder="Search by room name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm h-10 rounded-full px-6">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Room grid */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        {roomDetails && roomDetails.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {roomDetails.map((room) => (
              <RoomCard key={room.roomId} room={room} onBook={bookingHandler} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-base-content/50">
            No rooms available
          </p>
        )}
      </section>
    </div>
  );
}
