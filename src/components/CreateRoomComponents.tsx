import { getErrorMessage } from "../service/ErrorUtil";

import { useNavigate } from "react-router-dom";
import { createRoomApiCall, deleteRoomApiCall, getAllRoomsApiCall } from "../service/RoomService";
import { useEffect, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import ErrorBanner from "./ErrorBanner";
import type { RoomDto } from "../model/room.dto";

export default function CreateRoomComponents() {
  const navigate = useNavigate();
  const [roomDetails, setRoomDetails] = useState<RoomDto[]>([]);
  const [error, setError] = useState<string | null>(null);
  // file input ကို ရှင်းဖို့ key ပြောင်းပြီး ပြန်ဆောက် (changing the key resets the file box)
  const [fileInputKey, setFileInputKey] = useState(0);
  const [roomToDelete, setRoomToDelete] = useState<RoomDto | null>(null);
  const [formData, setFormData] = useState({
    roomName: "",
    roomDescription: "",
    fees: "",
    totalRooms: "10",
    maxGuests: "2",
    image: null as File | null,
  });

  useEffect(() => {
    getAllRoomsApiCall()
      .then((res) => setRoomDetails(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, files } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? (files ? files[0] : null) : value,
    }));
  };

  const editHandler = (id?: number) => {
    navigate(`/edit/${id}`);
  };

  const roomCreateHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.roomName || !formData.roomDescription || !formData.fees) {
      setError("Please fill in all required fields (Room Name, Description, Fees)");
      return;
    }

    setError(null);
    const data = new FormData();
    data.append("roomName", formData.roomName);
    data.append("roomDescription", formData.roomDescription);
    data.append("fees", formData.fees);
    data.append("totalRooms", formData.totalRooms);
    data.append("maxGuests", formData.maxGuests);
    if (formData.image) {
      data.append("imageBase64", formData.image);
    }

    createRoomApiCall(data)
      .then((res) => {
        console.log("Room created:", res.data);
        setFormData({
          roomName: "",
          roomDescription: "",
          fees: "",
          totalRooms: "10",
          maxGuests: "2",
          image: null,
        });
        setFileInputKey((k) => k + 1);
        getAllRoomsApiCall()
          .then((res) => setRoomDetails(res.data))
          .catch((err) => console.error(err));
      })
      .catch((err) => {
        console.error("Error creating room:", err);
        setError(getErrorMessage(err, "Failed to create room. Please try again."));
      });
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-4">
        <ErrorBanner message={error} onClose={() => setError(null)} />
      </div>
      <ConfirmDialog
        open={roomToDelete !== null}
        title="Delete this room?"
        message={`"${roomToDelete?.roomName ?? ""}" will be permanently deleted. A room type with active bookings cannot be deleted. Its old bookings (rejected or checked out) are deleted together with it.`}
        confirmText="Delete room"
        tone="error"
        onCancel={() => setRoomToDelete(null)}
        onConfirm={() => {
          const room = roomToDelete;
          setRoomToDelete(null);
          if (!room) return;
          setError(null);
          deleteRoomApiCall(String(room.roomId))
            .then(() =>
              getAllRoomsApiCall()
                .then((res) => setRoomDetails(res.data))
                .catch((err) => console.error(err))
            )
            .catch((err) => {
              console.error("Error deleting room:", err);
              setError(getErrorMessage(err, "Failed to delete room."));
            });
        }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={roomCreateHandler}>
          <div className="card w-full bg-base-100 shadow-xl p-6">
            <div className="card-body">
              <h2 className="card-title text-2xl font-bold mb-4 text-primary">
                Create a Room
              </h2>
              <div className="space-y-4" onClick={(e) => e.stopPropagation()}>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Room Name</span>
                  </label>
                  <input
                    type="text"
                    name="roomName"
                    value={formData.roomName}
                    onChange={handleInputChange}
                    placeholder="Enter room name"
                    className="input input-bordered w-full focus:input-primary"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Room Description</span>
                  </label>
                  <textarea
                    name="roomDescription"
                    value={formData.roomDescription}
                    onChange={handleInputChange}
                    placeholder="Enter room description"
                    className="textarea textarea-bordered w-full focus:textarea-primary"
                    required
                  ></textarea>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Fees</span>
                  </label>
                  <input
                    type="number"
                    name="fees"
                    value={formData.fees}
                    onChange={handleInputChange}
                    placeholder="Enter fees"
                    className="input input-bordered w-full focus:input-primary"
                    required
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Number of rooms</span>
                  </label>
                  <input
                    type="number"
                    name="totalRooms"
                    value={formData.totalRooms}
                    onChange={handleInputChange}
                    placeholder="e.g. 10"
                    className="input input-bordered w-full focus:input-primary"
                    required
                    min="1"
                    step="1"
                  />
                  <p className="mt-1 text-xs opacity-60">
                    How many rooms of this type the hotel has
                  </p>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Max guests per room</span>
                  </label>
                  <input
                    type="number"
                    name="maxGuests"
                    value={formData.maxGuests}
                    onChange={handleInputChange}
                    placeholder="e.g. 2"
                    className="input input-bordered w-full focus:input-primary"
                    required
                    min="1"
                    step="1"
                  />
                  <p className="mt-1 text-xs opacity-60">
                    How many guests one room of this type can hold
                  </p>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Image</span>
                  </label>
                  <input
                    key={fileInputKey}
                    type="file"
                    name="image"
                    onChange={handleInputChange}
                    className="file-input file-input-bordered w-full file-input-primary"
                    accept="image/*"
                  />
                </div>
                <div className="form-control mt-6">
                  <button
                    className="btn btn-primary w-full hover:bg-primary-focus"
                    type="submit"
                  >
                    Create Room
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>

        <div className="card w-full bg-base-100 shadow-xl lg:col-span-2">
          <div className="card-body">
            <h3 className="card-title text-2xl font-bold mb-4 text-primary">
              Room List
            </h3>
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-primary">
                    <th>#</th>
                    <th>Room Name</th>
                    <th>Room Description</th>
                    <th>Fees</th>
                    <th>Rooms</th>
                    <th>Guests</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {roomDetails && roomDetails.length > 0 ? (
                    roomDetails.map((room, index) => (
                      <tr key={room.roomId} className="hover:bg-base-200">
                        <th>{index + 1}</th>
                        <td>{room.roomName}</td>
                        <td>{room.roomDescription}</td>
                        <td>{`$${room.fees}`}</td>
                        <td>{room.totalRooms}</td>
                        <td>{room.maxGuests}</td>
                        <td>
                          {room.imageBase64 && (
                            <img
                              src={`data:image/jpeg;base64,${room.imageBase64}`}
                              alt={room.roomName}
                              style={{ height: "50px", objectFit: "cover" }}
                            />
                          )}
                        </td>
                       <td className="flex gap-1">
  <button
    className="btn btn-sm btn-outline btn-primary"
    onClick={() => editHandler(room.roomId)}
  >
    Edit
  </button>
  <button
    className="btn btn-sm btn-outline btn-error"
    onClick={() => setRoomToDelete(room)}
  >
    Delete
  </button>
</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
                        No rooms available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
