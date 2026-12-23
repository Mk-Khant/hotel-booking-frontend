import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { LuArrowRight, LuCarFront, LuSearch, LuSnowflake, LuWifi, LuWine } from "react-icons/lu";
import type { RoomDto } from "../model/room.dto";
import { getAllRoomsApiCall, getAvailableRoomsApiCall, searchRoomsByNameApiCall } from "../service/RoomService";
import { getErrorMessage } from "../service/ErrorUtil";
import ErrorBanner from "./ErrorBanner";
import RoomCard from "./RoomCard";

const services = [
  { icon: <LuSnowflake size={24} />, title: "Air Conditioning", text: "Individually controlled climate for your comfort." },
  { icon: <LuWine size={24} />, title: "Mini Bar", text: "A curated mini bar selection in every room." },
  { icon: <LuCarFront size={24} />, title: "Parking", text: "Secure on-site parking for all guests." },
  { icon: <LuWifi size={24} />, title: "WiFi", text: "Complimentary high-speed Wi-Fi throughout the hotel." },
];

export default function HomeComponent() {
  const navigate = useNavigate();
  const [roomDetails, setRoomDetails] = useState<RoomDto[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showRooms, setShowRooms] = useState<boolean>(false); // true after the guest presses Search

  // Check-in / Check-out ရွေးရင် backend က ရက်အလိုက် အခန်းကျန်ကို ရှာပေးတယ်၊ Guests နဲ့လည်း စစ်တယ်
  // With both dates the backend searches availability per date range and filters by guests
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchedDates, setSearchedDates] = useState<{ checkIn: string; checkOut: string } | null>(null);
  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const [guests, setGuests] = useState<string>("2");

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
    setSearchError(null);

    // ရက်ရွေးထားရင် availability search
    if (checkIn || checkOut) {
      if (!checkIn || !checkOut) {
        setSearchError("Please choose both a check-in and a check-out date.");
        return;
      }
      if (checkOut <= checkIn) {
        setSearchError("Check-out date must be after check-in date.");
        return;
      }
      try {
        const res = await getAvailableRoomsApiCall(checkIn, checkOut, searchQuery.trim(), Number(guests));
        setRoomDetails(res.data);
        setSearchedDates({ checkIn, checkOut });
      } catch (err) {
        setSearchError(getErrorMessage(err, "Could not check availability. Please try again."));
        return;
      }
      setShowRooms(true);
      return;
    }

    setSearchedDates(null);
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
    setShowRooms(true);
  };

  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  const bookingHandler = (roomId?: number) => {
    // ရက်ရွေးပြီးသားဆိုရင် booking form မှာ ရက်တွေ ကြိုဖြည့်ပေးမယ်
    const dates = searchedDates ? `?checkIn=${searchedDates.checkIn}&checkOut=${searchedDates.checkOut}` : "";
    navigate(`/booking/${roomId}${dates}`);
  };

  // Search မလုပ်ရသေးရင် room ၃ ခုပဲ "Featured" အဖြစ်ပြမယ်၊ Search လုပ်ရင် ရလဒ်အားလုံးပြမယ်
  // Before a search show 3 featured rooms; after a search show every match
  const visibleRooms = showRooms ? roomDetails : roomDetails.slice(0, 3);

  const fieldLabel = "text-[11px] font-medium uppercase tracking-[0.18em] text-base-content/50";
  const fieldInput =
    "mt-1 w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/30 [color-scheme:dark]";
  const fieldBox = "px-5 py-2 md:border-r md:border-white/10";

  return (
    <>
      {/* Hero */}
      <section className="relative isolate">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hotel.jpg')" }}
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-base-100/85 via-base-100/65 to-base-100" />
        <div className="mx-auto flex min-h-[78vh] max-w-4xl flex-col items-center justify-center px-6 pb-40 pt-24 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-primary">Welcome to Cloudy Hotel</p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-tight md:text-7xl">
            A quiet kind of <span className="text-primary">luxury</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-base-content/90 drop-shadow md:text-lg">
            Calm rooms, warm service and an evening skyline to come home to. Choose a room and make yourself at
            home.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/rooms" className="btn btn-primary rounded-full px-8">
              Explore rooms
            </Link>
            <a href="#services" className="btn btn-ghost rounded-full border border-white/30 bg-base-100/40 px-8 backdrop-blur">
              Our services
            </a>
          </div>
        </div>
      </section>

      {/* Floating search bar */}
      <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-6">
        <form
          onSubmit={submitHandler}
          className="grid items-center gap-2 rounded-3xl border border-white/10 bg-base-200/90 p-3 shadow-2xl backdrop-blur md:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] md:rounded-full"
        >
          <label className={fieldBox}>
            <span className={fieldLabel}>Room</span>
            <input
              type="text"
              className={fieldInput}
              placeholder="Single, Double, Suite..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>
          <label className={fieldBox}>
            <span className={fieldLabel}>Check-in</span>
            <input
              type="date"
              className={fieldInput}
              value={checkIn}
              min={today}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </label>
          <label className={fieldBox}>
            <span className={fieldLabel}>Check-out</span>
            <input
              type="date"
              className={fieldInput}
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </label>
          <label className={`${fieldBox} md:border-r-0`}>
            <span className={fieldLabel}>Guests</span>
            <select className={`${fieldInput} cursor-pointer`} value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} className="bg-base-200">
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-primary h-12 rounded-full px-8">
            <LuSearch size={18} /> Search
          </button>
        </form>
        {searchError && (
          <div className="mt-4">
            <ErrorBanner message={searchError} onClose={() => setSearchError(null)} />
          </div>
        )}
      </div>

      {/* Rooms */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              {showRooms ? "Search results" : "Featured"}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
              {showRooms ? "Available rooms" : "Rooms & suites"}
            </h2>
            {showRooms && searchedDates && (
              <p className="mt-2 text-sm text-base-content/60">
                {searchedDates.checkIn} → {searchedDates.checkOut}
              </p>
            )}
          </div>
          <Link to="/rooms" className="inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all">
            View all rooms <LuArrowRight />
          </Link>
        </div>

        {visibleRooms.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRooms.map((room) => (
              <RoomCard key={room.roomId} room={room} onBook={bookingHandler} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-base-content/50">
            No rooms available
          </p>
        )}
      </section>

      {/* Services */}
      <section id="services" className="border-y border-white/10 bg-base-200">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Our services</p>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Everything considered</h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 text-primary">
                  {s.icon}
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-base-content/60">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
