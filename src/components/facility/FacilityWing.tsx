"use client";

import type { ReactNode } from "react";
import { RoomSlider } from "@/components/facility/RoomSlider";
import { WingFieldLazy } from "@/components/three/WingFieldLazy";
import type { Room } from "@/data/types";

export function FacilityWing({
  id,
  title,
  lead,
  meta,
  rooms,
  sliderTitle,
  children,
}: {
  id?: string;
  title: string;
  lead: string;
  meta?: string;
  rooms: Room[];
  sliderTitle: string;
  children?: ReactNode;
}) {
  return (
    <div id={id} className="relative overflow-hidden">
      <WingFieldLazy className="pointer-events-none absolute inset-0 z-0 opacity-32 mix-blend-screen max-md:opacity-18" />
      <div className="relative z-[1]">
        <div className="mx-auto max-w-[90rem] px-4 pt-16 sm:px-8 sm:pt-20">
          <h2 className="type-title text-[color:var(--stone)]">{title}</h2>
          {meta && <p className="type-meta mt-3 text-[color:var(--brass)]">{meta}</p>}
          <p className="type-body mt-4 max-w-2xl text-[color:var(--mist)]">{lead}</p>
        </div>

        <div className="relative mt-12 pb-4">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brass)]/40 to-transparent" />
          <RoomSlider rooms={rooms} title={sliderTitle} />
        </div>

        {children && (
          <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-16 sm:px-8 sm:pb-20">{children}</div>
        )}
      </div>
    </div>
  );
}
