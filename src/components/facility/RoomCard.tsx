import { roomThemes } from "@/data/themes";
import type { Room } from "@/data/types";

export function RoomCard({ room }: { room: Room }) {
  const t = roomThemes[room.theme] ?? roomThemes.teal;
  return (
    <article
      className={`group relative overflow-hidden rounded-md border ${t.border} ${t.bg} transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(10,30,44,0.55)] ${
        room.wide ? "sm:col-span-2" : ""
      } ${room.fill ? "flex flex-col" : ""}`}
    >
      <div
        className={`relative overflow-hidden ${
          room.fill ? "min-h-[14rem] flex-1" : room.banner ? "h-60 sm:h-72" : "aspect-[4/3]"
        }`}
      >
        <img
          src={room.image}
          alt={room.name}
          loading="lazy"
          width={768}
          height={512}
          className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${t.tint} via-transparent to-transparent`} />
      </div>
      <div className="relative space-y-1 p-4">
        {room.n && (
          <div className={`font-mono text-[0.55rem] uppercase tracking-[0.22em] ${t.kicker}`}>{room.n}</div>
        )}
        <h3 className={`font-display text-lg font-semibold leading-tight ${t.label}`}>{room.name}</h3>
        {room.device && (
          <div className={`text-[0.6rem] uppercase tracking-[0.16em] ${t.device}`}>{room.device}</div>
        )}
        {room.sqft && (
          <div className={`font-mono text-[0.55rem] tracking-[0.12em] ${t.kicker}`}>{room.sqft}</div>
        )}
        {room.access && (
          <div
            className={`mt-2 inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-[0.55rem] font-medium uppercase tracking-[0.18em] ${t.border} ${t.device}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {room.access}
          </div>
        )}
      </div>
    </article>
  );
}
