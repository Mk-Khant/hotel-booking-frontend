import { LuArrowRight } from "react-icons/lu";
import type { RoomDto } from "../model/room.dto";

type RoomCardProps = {
  room: RoomDto;
  onBook: (roomId?: number) => void;
};

// Home နဲ့ Rooms စာမျက်နှာ နှစ်ခုလုံးမှာ သုံးတဲ့ room card တစ်ခုတည်း
// One room card shared by the Home and Rooms pages
export default function RoomCard({ room, onBook }: RoomCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-base-200 transition duration-300 hover:-translate-y-1 hover:border-primary/40">
      <div className="relative aspect-[4/3] overflow-hidden bg-base-300">
        {room.imageBase64 ? (
          <img
            src={`data:image/jpeg;base64,${room.imageBase64}`}
            alt={room.roomName}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-base-content/40">
            No photo yet
          </div>
        )}
        {room.availableRooms !== undefined && room.availableRooms !== null && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
              room.availableRooms === 0
                ? "bg-error/80 text-error-content"
                : "bg-success/80 text-success-content"
            }`}
          >
            {room.availableRooms === 0 ? "Sold out" : `${room.availableRooms} left`}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-base-100/80 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
          ${room.fees} / night
        </span>
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="font-display text-2xl font-semibold text-base-content">{room.roomName}</h3>
        {room.maxGuests !== undefined && (
          <p className="-mt-1 text-xs uppercase tracking-wider text-base-content/50">
            Up to {room.maxGuests} {room.maxGuests === 1 ? "guest" : "guests"}
          </p>
        )}
        <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-base-content/60">
          {room.roomDescription}
        </p>
        {room.availableRooms === 0 ? (
          <p className="mt-2 text-sm text-base-content/50">Not available for the selected dates</p>
        ) : (
          <button
            type="button"
            onClick={() => onBook(room.roomId)}
            className="mt-2 inline-flex items-center gap-2 self-start text-sm font-medium text-primary transition-all group-hover:gap-3"
          >
            View &amp; book <LuArrowRight />
          </button>
        )}
      </div>
    </article>
  );
}
