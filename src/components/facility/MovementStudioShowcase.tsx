"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type StudioPanel = {
  id: string;
  title: string;
  meta: string;
  summary: string;
  image: StaticImageData;
  points: string[];
};

export function MovementStudioShowcase({
  heading,
  lead,
  panels,
}: {
  heading: string;
  lead: string;
  panels: StudioPanel[];
}) {
  const [openId, setOpenId] = useState<string | null>(panels[0]?.id ?? null);

  return (
    <section className="movement-studio">
      <h2 className="type-title text-[color:var(--stone)]">{heading}</h2>
      <p className="type-body mt-4 max-w-2xl text-[color:var(--mist)]">{lead}</p>

      <div className="mt-10 grid gap-3 sm:gap-4 lg:grid-cols-2">
        {panels.map((panel) => {
          const open = openId === panel.id;
          return (
            <article
              key={panel.id}
              className={`movement-panel group relative overflow-hidden ${open ? "is-open" : ""}`}
            >
              <div className="relative min-h-[22rem] sm:min-h-[26rem]">
                <Image
                  src={panel.image}
                  alt={panel.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(7,19,28,0.25)_0%,rgba(7,19,28,0.55)_42%,rgba(7,19,28,0.94)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="type-meta text-[color:var(--brass)]">{panel.meta}</p>
                  <h3 className="mt-2 font-display text-[1.65rem] leading-tight tracking-tight text-[color:var(--stone)] sm:text-[1.9rem]">
                    {panel.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[color:var(--mist)]">{panel.summary}</p>
                  <button
                    type="button"
                    className="mt-5 inline-flex items-center gap-2 border border-[color:var(--brass)]/50 bg-[color:var(--ink)]/40 px-4 py-2.5 text-[0.65rem] font-semibold tracking-[0.18em] text-[color:var(--stone)] uppercase backdrop-blur-sm transition-colors hover:border-[color:var(--brass)] hover:text-[color:var(--brass)]"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : panel.id)}
                  >
                    {open ? "Hide details" : "View details"}
                  </button>
                </div>
              </div>
              {open && (
                <ul className="space-y-2.5 border-t border-[color:var(--brass)]/25 bg-[color:var(--ocean)] px-6 py-5 sm:px-8">
                  {panel.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-[color:var(--mist)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--brass)]" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
