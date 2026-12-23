import { getErrorMessage } from "../service/ErrorUtil";
import { useEffect, useState } from "react";
import ErrorBanner from "./ErrorBanner";
import { useNavigate, useParams } from "react-router-dom";
import { getRoomByIdApiCall, updateRoomApiCall } from "../service/RoomService";
import type { RoomDto } from "../model/room.dto";

export default function EditRoomComponents() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    roomName: "",
    roomDescription: "",
    fees: "",
    totalRooms: "10",
    maxGuests: "2",
    image: null as File | null,
  });
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      getRoomByIdApiCall(id) 
        .then((res) => {
          const room: RoomDto = res.data;
          setFormData({
            roomName: room.roomName || "",
            roomDescription: room.roomDescription || "",
            fees: room.fees ? String(room.fees) : "",
            totalRooms: room.totalRooms ? String(room.totalRooms) : "10",
            maxGuests: room.maxGuests ? String(room.maxGuests) : "2",
            image: null,
          });
          setImagePreview(room.imageBase64 ? `data:image/jpeg;base64,${room.imageBase64}` : null);
        })
        .catch((err) => {
          console.error("Error fetching room:", err);
        });
    }
  }, [id]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, files } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? (files ? files[0] : null) : value,
    }));

    if (type === "file" && files && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const roomEditHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.roomName || !formData.roomDescription || !formData.fees) {
      setError("Please fill in all required fields (Room Name, Description, Fees)");
      return;
    }

    setError(null);
    const data = new FormData();
    data.append("roomName", formData.roomName);
    data.append("roomDescription", formData.roomDescription);
    data.append("fees", String(formData.fees));
    data.append("totalRooms", formData.totalRooms);
    data.append("maxGuests", formData.maxGuests);
    if (formData.image) {
      data.append("imageBase64", formData.image); 
    }

    try {
      await updateRoomApiCall(id!, data);
      navigate("/admin-room");
    } catch (err) {
      console.error("Error updating room:", err);
      setError(getErrorMessage(err, "Failed to update room. Please try again."));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-100 py-10">
      <div className="card w-full max-w-md bg-base-200 shadow-xl p-6">
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold mb-4 text-primary">
            Edit Room #{id}
          </h2>
          <form className="space-y-4" onSubmit={roomEditHandler}>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Room Name *</span>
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
                <span className="label-text font-semibold">
                  Room Description *
                </span>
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
                <span className="label-text font-semibold">Fees *</span>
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
              {imagePreview ? (
                <div className="mb-4">
                  <img
                    src={imagePreview} alt="" className="w-full h-40 object-cover rounded" 
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ) : (
                <div className="mb-4 text-gray-500">No image available</div>
              )}
              <input
                type="file"
                name="image"
                onChange={handleInputChange}
                className="file-input file-input-bordered w-full file-input-primary"
                accept="image/*"
              />
            </div>
            <ErrorBanner message={error} onClose={() => setError(null)} />
            <div className="form-control mt-6">
              <button
                type="submit"
                className="btn btn-primary w-full hover:bg-primary-focus"
              >
                Update Room
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
