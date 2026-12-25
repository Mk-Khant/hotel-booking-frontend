import { getErrorMessage } from "../service/ErrorUtil";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { useEffect, useState, type FormEvent } from "react";
import type { RoomDto } from "../model/room.dto";
import { getAllRoomsApiCall } from "../service/RoomService";
import { createBookingApiCall } from "../service/BookingService";

type BookingFormElement = HTMLFormElement & {
  customerName: HTMLInputElement;
  roomName: HTMLInputElement;
  checkInDate: HTMLInputElement;
  checkOutDate: HTMLInputElement;
  image: HTMLInputElement;
};

export default function BookingComponent() {
  const navigator = useNavigate();
  const { roomId } = useParams<string>();
  const [searchParams] = useSearchParams();
  const presetCheckIn = searchParams.get("checkIn") ?? "";
  const presetCheckOut = searchParams.get("checkOut") ?? "";
  const [selectedRoom, setSelectedRoom] = useState<RoomDto | null>(null);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
    console.log("Room ID from URL:", roomId);
    getAllRoomsApiCall()
      .then((res) => {
        console.log("Room Details in Booking:", res.data);
        const room = res.data.find((room: RoomDto) => String(room.roomId) === String(roomId));
        console.log("Selected Room:", room);
        setSelectedRoom(room || null);
      })
      .catch((err) => {
        console.error("Error fetching rooms:", err);
        setSelectedRoom(null);
        setError("Failed to load rooms. Please try again.");
      });
  }, [roomId]);

  const createBookingHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as BookingFormElement;
    setError(null);

    const bookingDto = {
      customerName: form.customerName.value,
      roomName: form.roomName.value,
      checkInDate: form.checkInDate.value,
      checkOutDate: form.checkOutDate.value,
      imageBase64: form.image.files?.[0],
    };

    if (new Date(bookingDto.checkOutDate) <= new Date(bookingDto.checkInDate)) {
      setError("Check-out date must be after check-in date");
      return;
    }

    const formData = new FormData();
    formData.append("customerName", bookingDto.customerName);
    formData.append("roomName", bookingDto.roomName);
    formData.append("checkInDate", bookingDto.checkInDate);
    formData.append("checkOutDate", bookingDto.checkOutDate);
    if (bookingDto.imageBase64) {
      formData.append("imageBase64", bookingDto.imageBase64);
    }

    console.log("Booking Data:", {
      customerName: bookingDto.customerName,
      roomName: bookingDto.roomName,
      checkInDate: bookingDto.checkInDate,
      checkOutDate: bookingDto.checkOutDate,
      imageBase64: bookingDto.imageBase64 ? "File attached" : "No file",
    });

    try {
      const response = await createBookingApiCall(formData);
      console.log("Booking created successfully:", response.data);
      form.reset();
      navigator("/booking-history"); 
    } catch (err) {
      console.error("Error creating booking:", err);
      setError(getErrorMessage(err, "Failed to create booking. Please check your input or try again later."));
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 flex justify-center items-center min-h-screen">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        {selectedRoom ? (
          <div className="card-body">
            <h2 className="card-title text-2xl font-bold mb-4 text-primary">
              Create a Booking
            </h2>
            <p className="-mt-2 mb-2 text-sm opacity-70">
              Fill in your details and dates. An E-Receipt is required: attach a photo or screenshot of your
              payment or bank transfer so our staff can confirm your booking.
            </p>
            <form onSubmit={createBookingHandler} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Name</span>
                </label>
                <input
                  type="text"
                  name="customerName"
                  placeholder="Enter name"
                  className="input input-bordered w-full focus:input-primary"
                  required
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Room</span>
                </label>
                <input
                  type="text"
                  name="roomName"
                  value={selectedRoom?.roomName || "No room selected"}
                  className="input input-bordered w-full focus:input-primary"
                  readOnly
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Check-In Date</span>
                  </label>
                  <input
                    type="date"
                    name="checkInDate"
                    defaultValue={presetCheckIn}
                    className="input input-bordered w-full focus:input-primary"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Check-Out Date</span>
                  </label>
                  <input
                    type="date"
                    name="checkOutDate"
                    defaultValue={presetCheckOut}
                    className="input input-bordered w-full focus:input-primary"
                    required
                  />
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">E-Receipt (required)</span>
                </label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  required
                  className="file-input file-input-bordered w-full file-input-primary"
                />
              </div>
              {error && (
                <div role="alert" className="alert alert-error alert-soft flex items-start gap-3 rounded-xl border border-error/40">
                  <span className="mt-0.5 text-lg">⚠</span>
                  <div className="flex-1">
                    <p className="font-semibold">Booking could not be created</p>
                    <p className="text-sm opacity-90">{error}</p>
                  </div>
                  <button type="button" className="btn btn-ghost btn-xs" onClick={() => setError(null)}>
                    ✕
                  </button>
                </div>
              )}
              <div className="form-control mt-6">
                <button
                  type="submit"
                  className="btn btn-primary w-full hover:bg-primary-focus"
                >
                  Create Booking
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center text-gray-500">
            No room selected
          </div>
        )}
      </div>
    </div>
  );
}
