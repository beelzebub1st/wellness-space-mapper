import Image from "next/image";
import type { Room } from "@/data/types";

export function RoomRail({ rooms, title }: { rooms: Room[]; title: string }) {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-4 px-1">
        <h3 className="font-display text-xl tracking-tight text-[color:var(--stone)] sm:text-2xl">{title}</h3>
        <p className="type-meta hidden text-[color:var(--mist)] sm:block">Scroll the atelier wall</p>
      </div>
      <div className="room-rail">
        {rooms.map((room, i) => (
          <article
            key={`${room.n ?? ""}${room.name}`}
            className="group reveal-card overflow-hidden rounded-sm border border-[color:var(--brass)]/30 bg-[color:var(--ocean)]"
            style={{ animationDelay: `${Math.min(i, 8) * 55}ms` }}
          >
            <div className="room-card-surface">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(max-width: 768px) 82vw, 24rem"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--ink)]/90 via-[color:var(--ink)]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brass)]/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="space-y-1.5 border-t border-[color:var(--brass)]/20 bg-[color:var(--paper)] p-4 text-[color:var(--ocean)]">
                {room.n && (
                  <div className="font-mono text-[0.55rem] tracking-[0.2em] text-[color:var(--brass-deep)] uppercase">
                    {room.n}
                  </div>
                )}
                <h4 className="font-display text-[1.15rem] leading-tight font-semibold tracking-tight">{room.name}</h4>
                {room.device && (
                  <p className="text-[0.62rem] tracking-[0.14em] text-[#4a6678] uppercase">{room.device}</p>
                )}
                {room.sqft && (
                  <p className="font-mono text-[0.55rem] tracking-[0.12em] text-[color:var(--brass-deep)]">
                    {room.sqft}
                  </p>
                )}
                {room.access && (
                  <p className="mt-2 inline-block border border-[color:var(--brass)]/40 px-2 py-1 text-[0.55rem] tracking-[0.16em] uppercase">
                    {room.access}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
