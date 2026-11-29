"use client";

import { useMemo, useState } from "react";
import { RoomSlider } from "@/components/facility/RoomSlider";
import { WingFieldLazy } from "@/components/three/WingFieldLazy";
import {
  beautyRooms,
  consultRooms,
  dentalRoom,
  examRooms,
  fitnessRoom,
  floor1Bathrooms,
  floor1Reception,
  floor2Bathrooms,
  floor2Offices,
  imooveRooms,
  laundryRoom,
  lockerRooms,
  recoveryRooms,
  towelSupply,
  treatmentSupply,
  wellnessLoungeRoom,
} from "@/data/flagship";
import type { Room } from "@/data/types";
import { ExamInfo } from "@/components/ExamInfo";
import { ImooveInfo } from "@/components/ImooveInfo";
import { BodySculptingInfo } from "@/components/BodySculptingInfo";
import { MovementStudioShowcase } from "@/components/facility/MovementStudioShowcase";
import { flagshipMovementCopy, flagshipMovementPanels } from "@/data/movementStudio";

export function FlagshipExplorer() {
  const [floor, setFloor] = useState<1 | 2>(1);

  const floor1Rooms: Room[] = useMemo(
    () => [
      floor1Reception,
      wellnessLoungeRoom,
      ...examRooms,
      treatmentSupply,
      dentalRoom,
      ...consultRooms,
      fitnessRoom,
      ...imooveRooms,
      ...recoveryRooms,
      towelSupply,
      laundryRoom,
      ...lockerRooms,
      ...floor1Bathrooms,
    ],
    [],
  );

  const floor2Rooms: Room[] = useMemo(
    () => [...floor2Offices, ...floor2Bathrooms, ...beautyRooms],
    [],
  );

  const rooms = floor === 1 ? floor1Rooms : floor2Rooms;

  return (
    <div className="relative overflow-hidden">
      <WingFieldLazy className="pointer-events-none absolute inset-0 z-0 opacity-32 mix-blend-screen max-md:opacity-18" />

      <div className="relative z-[1]">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-4 pt-16 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pt-20">
          <div className="max-w-2xl">
            <h2 className="type-title text-[color:var(--stone)]">
              {floor === 1 ? "Clinical Treatment Wing" : "Executive & Wellness Suite"}
            </h2>
            <p className="type-body mt-4 text-[color:var(--mist)]">
              {floor === 1
                ? "Main Reception & Wellness Lounge · Medical Exam & Treatment · Holistic Dental · Therapy & Rehabilitation · Consultation · Phlebotomy · Recovery · Lockers · Restrooms"
                : "Executive Offices · Clinical Laboratory · Compounding Pharmacy · Medical Storage · Beauty Treatment Rooms · Executive Lounge · Executive Restrooms"}
            </p>
          </div>
          <div className="floor-toggle inline-flex overflow-hidden rounded-sm border border-[color:var(--brass)]/40">
            {[1, 2].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFloor(f as 1 | 2)}
                className={
                  floor === f
                    ? "bg-[color:var(--brass)] px-5 py-3 text-[0.68rem] font-semibold tracking-[0.16em] text-[color:var(--ink)] uppercase"
                    : "bg-transparent px-5 py-3 text-[0.68rem] tracking-[0.16em] text-[color:var(--mist)] uppercase hover:bg-[color:var(--ink-soft)] hover:text-[color:var(--stone)]"
                }
              >
                Floor {f}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-12 pb-4">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brass)]/40 to-transparent" />
          <RoomSlider
            key={floor}
            rooms={rooms}
            title={floor === 1 ? "First floor rooms" : "Second floor rooms"}
          />
        </div>

        <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-16 sm:px-8 sm:pb-20">
          {floor === 1 ? (
            <div className="space-y-12">
              <MovementStudioShowcase
                heading={flagshipMovementCopy.heading}
                lead={flagshipMovementCopy.lead}
                panels={flagshipMovementPanels}
              />
              <div className="space-y-5">
                <ExamInfo />
                <ImooveInfo />
              </div>
            </div>
          ) : (
            <BodySculptingInfo />
          )}

          <p className="mt-16 max-w-2xl text-sm leading-relaxed text-[color:var(--mist)]">
            Two floors · exam and dental suites · recovery · beauty and wellness · compounding pharmacy — every room
            photographed for the atelier wall above.
          </p>
        </div>
      </div>
    </div>
  );
}
