import { useEffect, useState } from "react";
import { isAdmin } from "../service/AuthService";
import type { BookingDto } from "../model/booking.dto";
import { deleteBookingApiCall, getAllBookingsApiCall, updateBookingStatusApiCall } from "../service/BookingService";

export default function BookingHistoryComponent() {
  const [bookingDetails, setBookingDetails] = useState<BookingDto[]>([]);

  useEffect(() => {
  getAllBookingsApiCall()
    .then((res) =>
      setBookingDetails(
        res.data.map((booking) => ({ ...booking, status: booking.status || "Pending" }))
      )
    )
    .catch((err) => console.error(err));
}, []); 

  const beAdmin = isAdmin();

  const approvedHandler = (id) => {
  console.log(`Attempting to approve booking with ID: ${id}`);
  updateBookingStatusApiCall(String(id), "Approved")
    .then((response) => {
      console.log(`API Response:`, response.data);
      getAllBookingsApiCall()
        .then((res) =>
          setBookingDetails(
            res.data.map((booking) => ({ ...booking, status: booking.status || "Pending" }))
          )
        )
        .catch((err) => console.error("Error refreshing bookings:", err));
      console.log(`Booking with ID: ${id} approved`);
    })
    .catch((err) => {
      console.error("Error approving booking:", err);
      alert("Failed to approve booking. Please try again.");
    });
};
 

  return (
    <div className="w-full p-4">
      <div className="card w-full bg-base-100 shadow-2xl rounded-xl p-6">
        <h3 className="text-3xl font-extrabold text-primary mb-6 tracking-tight">
          Booking List
        </h3>
        {bookingDetails && bookingDetails.length > 0 ? (
          <div className="space-y-4">
            {bookingDetails.map((booking) => (
              <div
                key={booking.bookingId}
                className="w-full bg-base-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-shrink-0">
                    {booking.imageBase64 ? (
                      <img
                        src={`data:image/jpeg;base64,${booking.imageBase64}`}
                        alt={booking.roomName}
                        className="h-16 w-16 object-cover rounded-md"
                        onError={(e) => {
                          e.currentTarget.src = "/fallback-image.jpg"; // Fallback image
                        }}
                      />
                    ) : (
                      <div className="h-16 w-16 bg-gray-200 rounded-md flex items-center justify-center">
                        <span className="text-gray-400 text-sm">
                          No Receipt
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        Booking ID
                      </p>
                      <p className="text-lg font-medium">{booking.bookingId}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        Customer
                      </p>
                      <p className="text-lg font-medium">
                        {booking.customerName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        Room
                      </p>
                      <p className="text-lg font-medium">{booking.roomName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        Check-In
                      </p>
                      <p className="text-lg font-medium">
                        {new Date(booking.checkInDate).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        Check-Out
                      </p>
                      <p className="text-lg font-medium">
                        {new Date(booking.checkOutDate).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        Status
                      </p>
                      <span
                        className={`badge badge-sm ${
                          booking.status === "Approved"
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>
                  {beAdmin && (
                    <div className="flex sm:flex-col gap-2 sm:items-end">
                      <button
                        className="btn btn-sm btn-primary font-medium hover:bg-primary-focus transition-colors duration-200 w-24"
                        onClick={() => approvedHandler(booking.bookingId)}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-sm btn-outline btn-error font-medium hover:bg-primary-focus transition-colors duration-200 w-24"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Are you sure you want to delete this room?"
                            )
                          ) {
                            deleteBookingApiCall(String( booking.bookingId))
                              .then(() => {
                                console.log(`Booking ${booking.bookingId} deleted`);
                                getAllBookingsApiCall()
                                  .then((res) => setBookingDetails(res.data))
                                  .catch((err) => console.error(err));
                              })
                              .catch((err) => {
                                console.error("Error deleting booking:", err);
                                alert("Failed to delete booking.");
                              });
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-gray-500 text-lg">
            No bookings available
          </div>
        )}
      </div>
    </div>
  );
}
