import { useEffect, useState } from "react";
import { isAdmin, isReceptionist } from "../service/AuthService";
import type { BookingDto } from "../model/booking.dto";
import ConfirmDialog from "./ConfirmDialog";
import ErrorBanner from "./ErrorBanner";
import { getErrorMessage } from "../service/ErrorUtil";
import { deleteBookingApiCall, getAllBookingsApiCall, updateBookingStatusApiCall } from "../service/BookingService";

export default function BookingHistoryComponent() {
  const [bookingDetails, setBookingDetails] = useState<BookingDto[]>([]);
  // E-Receipt ကို ပုံကြီးနဲ့ကြည့်ဖို့ (the receipt shown in the big preview window)
  const [preview, setPreview] = useState<BookingDto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<{
    title: string;
    message: string;
    confirmText: string;
    tone: "warning" | "error";
    run: () => void;
  } | null>(null);

  // ADMIN နဲ့ RECEPTIONIST က Approve လုပ်ခွင့်ရှိ၊ ADMIN ပဲ Delete လုပ်ခွင့်ရှိ
  // ADMIN and RECEPTIONIST may approve; only ADMIN may delete
  const canApprove = isAdmin() || isReceptionist();
  const canDelete = isAdmin();

  const loadBookings = () =>
    getAllBookingsApiCall()
      .then((res) =>
        setBookingDetails(
          res.data.map((booking: BookingDto) => ({ ...booking, status: booking.status || "PENDING" }))
        )
      )
      .catch((err) => console.error("Error loading bookings:", err));

  useEffect(() => {
    loadBookings();
  }, []);

  // Esc နှိပ်ရင် ပိတ် (close the preview with Esc)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ပုံကို tab အသစ်မှာ အရွယ်အစားအပြည့် ဖွင့် (open the image full size in a new tab)
  const openFullSize = (base64: string) => {
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
    window.open(url, "_blank");
  };

  // APPROVED ဒါမှမဟုတ် REJECTED ပေး (staff decides: APPROVED or REJECTED)
  const decide = (id: number, status: "APPROVED" | "REJECTED") => {
    setError(null);
    updateBookingStatusApiCall(String(id), status)
      .then(() => loadBookings())
      .catch((err) => {
        console.error("Error updating booking:", err);
        setError(getErrorMessage(err, "Failed to update the booking. Please try again."));
        loadBookings();
      });
  };

  const remove = (id: number) => {
    setError(null);
    deleteBookingApiCall(String(id))
      .then(() => loadBookings())
      .catch((err) => {
        console.error("Error deleting booking:", err);
        setError(getErrorMessage(err, "Failed to delete booking."));
      });
  };

  // Reject / Delete မလုပ်ခင် မေးမယ့် dialog (themed confirm dialog)
  const askReject = (id?: number) => {
    if (id === undefined) return;
    setConfirm({
      title: "Reject this booking?",
      message: `Booking #${id} will be rejected and the room will be released for other guests.`,
      confirmText: "Reject booking",
      tone: "warning",
      run: () => decide(id, "REJECTED"),
    });
  };

  const askDelete = (id?: number) => {
    if (id === undefined) return;
    setConfirm({
      title: "Delete this booking?",
      message: `Booking #${id} will be permanently deleted. This cannot be undone.`,
      confirmText: "Delete booking",
      tone: "error",
      run: () => remove(id),
    });
  };

  return (
    <div className="w-full p-4">
      <div className="card w-full bg-base-100 shadow-2xl rounded-xl p-6">
        <h3 className="text-3xl font-extrabold text-primary mb-6 tracking-tight">
          Booking List
        </h3>
        <div className="mb-4">
          <ErrorBanner message={error} onClose={() => setError(null)} />
        </div>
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
                      <button
                        type="button"
                        className="group relative block h-16 w-16 overflow-hidden rounded-md border border-white/10"
                        title="Click to view the receipt"
                        onClick={() => setPreview(booking)}
                      >
                        <img
                          src={`data:image/jpeg;base64,${booking.imageBase64}`}
                          alt={`Receipt of booking ${booking.bookingId}`}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-[10px] font-semibold uppercase tracking-wide text-white opacity-0 transition-opacity group-hover:opacity-100">
                          View
                        </span>
                      </button>
                    ) : (
                      <div className="h-16 w-16 bg-base-300 rounded-md flex items-center justify-center">
                        <span className="text-base-content/50 text-xs text-center">
                          No Receipt
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Booking ID</p>
                      <p className="text-lg font-medium">{booking.bookingId}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Customer</p>
                      <p className="text-lg font-medium">{booking.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Room</p>
                      <p className="text-lg font-medium">{booking.roomName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Check-In</p>
                      <p className="text-lg font-medium">
                        {new Date(booking.checkInDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Check-Out</p>
                      <p className="text-lg font-medium">
                        {new Date(booking.checkOutDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Status</p>
                      <span
                        className={`badge badge-sm ${
                          booking.status === "APPROVED"
                            ? "badge-success"
                            : booking.status === "REJECTED"
                            ? "badge-error"
                            : "badge-warning"
                        }`}
                      >
                        {booking.status.charAt(0) + booking.status.slice(1).toLowerCase()}
                      </span>
                    </div>
                  </div>
                  {(canDelete || (canApprove && booking.status === "PENDING")) && (
                    <div className="flex sm:flex-col gap-2 sm:items-end">
                      {canApprove && booking.status === "PENDING" && (
                        <>
                          <button
                            className="btn btn-sm btn-primary font-medium hover:bg-primary-focus transition-colors duration-200 w-24"
                            onClick={() => booking.bookingId !== undefined && decide(booking.bookingId, "APPROVED")}
                          >
                            Approve
                          </button>
                          <button
                            className="btn btn-sm btn-outline btn-warning font-medium transition-colors duration-200 w-24"
                            onClick={() => askReject(booking.bookingId)}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {canDelete && (
                        <button
                          className="btn btn-sm btn-outline btn-error font-medium hover:bg-primary-focus transition-colors duration-200 w-24"
                          onClick={() => askDelete(booking.bookingId)}
                        >
                          Delete
                        </button>
                      )}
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
      <ConfirmDialog
        open={confirm !== null}
        title={confirm?.title ?? ""}
        message={confirm?.message ?? ""}
        confirmText={confirm?.confirmText}
        tone={confirm?.tone}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          confirm?.run();
          setConfirm(null);
        }}
      />
      {preview && preview.imageBase64 && (
        <div className="modal modal-open" role="dialog" aria-modal="true" onClick={() => setPreview(null)}>
          <div className="modal-box max-w-4xl bg-base-200" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-primary">E-Receipt</h3>
                <p className="text-sm text-base-content/70">
                  Booking #{preview.bookingId} · {preview.customerName} · {preview.roomName}
                </p>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setPreview(null)}>
                ✕
              </button>
            </div>
            <div className="flex max-h-[70vh] justify-center overflow-auto rounded-lg bg-black/40 p-2">
              <img
                src={`data:image/jpeg;base64,${preview.imageBase64}`}
                alt={`Receipt of booking ${preview.bookingId}`}
                className="h-auto max-w-full"
              />
            </div>
            <div className="modal-action">
              <button className="btn btn-outline btn-primary" onClick={() => openFullSize(preview.imageBase64)}>
                Open full size
              </button>
              <button className="btn btn-primary" onClick={() => setPreview(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
