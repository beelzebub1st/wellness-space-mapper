"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Room } from "@/data/types";

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d={dir === "prev" ? "M11 4L6 9l5 5" : "M7 4l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RoomSlider({ rooms, title }: { rooms: Room[]; title: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el || rooms.length === 0) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-room-card]"));
    if (!cards.length) return;

    const trackLeft = el.getBoundingClientRect().left;
    const mid = trackLeft + el.clientWidth / 2;
    let closest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const c = rect.left + rect.width / 2;
      const d = Math.abs(c - mid);
      if (d < best) {
        best = d;
        closest = i;
      }
    });
    setIndex(closest);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, [rooms.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelectorAll<HTMLElement>("[data-room-card]")[i];
    if (!card) return;
    const cardLeft = card.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
    const left = cardLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, []);

  const step = useCallback(
    (dir: -1 | 1) => {
      const next = Math.max(0, Math.min(rooms.length - 1, index + dir));
      scrollTo(next);
    },
    [index, rooms.length, scrollTo],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = trackRef.current;
      if (!el) return;
      const active = document.activeElement;
      const inSlider = el.contains(active) || active === document.body || active === document.documentElement;
      if (!inSlider) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const progress = rooms.length > 1 ? index / (rooms.length - 1) : 0;

  return (
    <section className="room-slider" aria-roledescription="carousel" aria-label={title}>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4 px-[max(1rem,calc((100vw-90rem)/2+1rem))] sm:px-[max(2rem,calc((100vw-90rem)/2+2rem))]">
        <div>
          <h3 className="font-display text-xl tracking-tight text-[color:var(--stone)] sm:text-2xl">{title}</h3>
          <p className="type-meta mt-2 text-[color:var(--mist)]">
            {String(index + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="slider-nav"
            aria-label="Previous room"
            disabled={!canPrev}
            onClick={() => step(-1)}
          >
            <Chevron dir="prev" />
          </button>
          <button
            type="button"
            className="slider-nav"
            aria-label="Next room"
            disabled={!canNext}
            onClick={() => step(1)}
          >
            <Chevron dir="next" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="room-slider__track"
        tabIndex={0}
        role="group"
        aria-label="Room photographs"
      >
        {rooms.map((room, i) => {
          const active = i === index;
          return (
            <article
              key={`${room.n ?? ""}${room.name}`}
              data-room-card
              className={`room-slider__card group reveal-card ${active ? "is-active" : ""}`}
              style={{ animationDelay: `${Math.min(i, 6) * 45}ms` }}
              aria-current={active ? "true" : undefined}
              onClick={() => scrollTo(i)}
            >
              <div className="room-card-surface relative overflow-hidden rounded-sm border border-[color:var(--brass)]/30 bg-[color:var(--ocean)]">
                <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[16/11]">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 88vw, 40rem"
                    className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.05]"
                    priority={i < 2}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,19,28,0.92)_0%,rgba(7,19,28,0.2)_45%,transparent_70%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brass)]/75 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-[.is-active]:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-5 sm:p-6">
                    {room.n && (
                      <div className="font-mono text-[0.55rem] tracking-[0.2em] text-[color:var(--brass)] uppercase">
                        {room.n}
                      </div>
                    )}
                    <h4 className="font-display text-[1.35rem] leading-tight font-semibold tracking-tight text-[color:var(--stone)] sm:text-[1.55rem]">
                      {room.name}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {room.device && (
                        <p className="text-[0.62rem] tracking-[0.14em] text-[color:var(--mist)] uppercase">{room.device}</p>
                      )}
                      {room.sqft && (
                        <p className="font-mono text-[0.55rem] tracking-[0.12em] text-[color:var(--brass)]">{room.sqft}</p>
                      )}
                    </div>
                    {room.access && (
                      <p className="mt-2 inline-block border border-[color:var(--brass)]/45 px-2 py-1 text-[0.55rem] tracking-[0.16em] text-[color:var(--stone)] uppercase">
                        {room.access}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-6 max-w-[90rem] px-4 sm:px-8">
        <div className="slider-progress" role="presentation">
          <div className="slider-progress__fill" style={{ transform: `scaleX(${progress || 0.02})` }} />
        </div>
      </div>
    </section>
  );
}
