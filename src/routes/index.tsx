import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { LocationTabs } from "@/components/LocationTabs";
import { ImooveInfo } from "@/components/ImooveInfo";
import { ExamInfo } from "@/components/ExamInfo";
import { BodySculptingInfo } from "@/components/BodySculptingInfo";
import { SiteShell, FacilityHero, BuildingShell } from "@/components/SiteShell";
import { RoomCard } from "@/components/facility/RoomCard";
import { SectionLabel } from "@/components/facility/SectionLabel";
import { StatsStrip } from "@/components/facility/StatsStrip";
import { brandPalette, brandPillars } from "@/data/themes";
import {
  beautyRooms,
  consultRooms,
  dentalRoom,
  examRooms,
  fitnessRoom,
  flagshipCopy,
  flagshipStats,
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Wellness Tech Group — Facility Floor Plan" },
      {
        name: "description",
        content:
          "Wellness Tech is the flagship full-service longevity and research facility of The Wellness Tech Group. From prevention to lifelong wellness, every service is designed to care for the patient in every aspect of life.",
      },
      { property: "og:title", content: "The Wellness Tech Group — Facility Floor Plan" },
      {
        property: "og:description",
        content:
          "Wellness Tech flagship full-service longevity and research facility: Icoone® laser rooms, iMoove® platforms, recovery wing, locker rooms, and executive wellness suite.",
      },
    ],
  }),
  component: FloorPlan,
});

function FloorPlan() {
  const [floor, setFloor] = useState<1 | 2>(1);

  return (
    <SiteShell>
      <FacilityHero
        brand={flagshipCopy.brand}
        title={flagshipCopy.title}
        tagline={flagshipCopy.tagline}
        subtitle={flagshipCopy.subtitle}
        description={flagshipCopy.description}
        pillars={brandPillars}
      >
        <LocationTabs variant="teal" />
        <div className="mx-auto mt-10 flex max-w-md overflow-hidden rounded-sm border border-[color:var(--wt-gold)]/35 bg-[color:var(--wt-ocean)]/50 backdrop-blur">
          {[1, 2].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFloor(f as 1 | 2)}
              className={`flex-1 py-3 text-[0.68rem] uppercase tracking-[0.2em] transition-all ${
                floor === f
                  ? "bg-gradient-to-r from-[color:var(--wt-gold)] to-[color:var(--wt-gold-deep)] font-semibold text-[color:var(--wt-ink)]"
                  : "text-[color:var(--wt-aurora)] hover:text-[#E8D5A8]"
              }`}
            >
              {f === 1 ? "First Floor" : "Second Floor"}
            </button>
          ))}
        </div>
      </FacilityHero>

      <main className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-light tracking-wide sm:text-3xl">
            {floor === 1 ? flagshipCopy.floor1Title : flagshipCopy.floor2Title}
          </h2>
          <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-[color:var(--wt-aurora)]">
            {floor === 1 ? flagshipCopy.floor1Summary : flagshipCopy.floor2Summary}
          </p>
        </div>

        <BuildingShell>
          {floor === 1 ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <RoomCard room={floor1Reception} />
                <RoomCard room={wellnessLoungeRoom} />
              </div>

              <SectionLabel kicker="North Corridor" title="Medical Examination & Treatment Rooms" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {examRooms.map((r) => (
                  <RoomCard key={r.n} room={r} />
                ))}
              </div>
              <ExamInfo />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <RoomCard room={treatmentSupply} />
              </div>

              <SectionLabel kicker="Integrated Oral Health" title="Holistic Dental Suite" />
              <div className="grid grid-cols-1 gap-4">
                <RoomCard room={dentalRoom} />
              </div>

              <SectionLabel kicker="Concierge Corridor" title="Private Consultación Suite" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {consultRooms.map((r) => (
                  <RoomCard key={r.n} room={r} />
                ))}
              </div>

              <SectionLabel kicker="Performance & Recovery" title="Fitness & Recovery Wing" />
              <div className="grid grid-cols-1 gap-4">
                <RoomCard room={fitnessRoom} />
              </div>

              <div className="grid grid-cols-1 gap-4">
                {imooveRooms.map((r) => (
                  <RoomCard key={r.n} room={r} />
                ))}
              </div>
              <ImooveInfo />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recoveryRooms.map((r) => (
                  <RoomCard key={r.name} room={r} />
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <RoomCard room={towelSupply} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <RoomCard room={laundryRoom} />
              </div>

              <SectionLabel kicker="Spa-Style Amenities" title="Locker Rooms & Showers" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {lockerRooms.map((r) => (
                  <RoomCard key={r.name} room={r} />
                ))}
              </div>

              <SectionLabel kicker="Guest Amenities" title="Restrooms" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {floor1Bathrooms.map((r) => (
                  <RoomCard key={r.n} room={r} />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <SectionLabel kicker="Staircase & Elevator Core" title="Executive Offices" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {floor2Offices.map((r) => (
                  <RoomCard key={r.name} room={r} />
                ))}
              </div>

              <SectionLabel kicker="Executive Amenities" title="Executive Restrooms" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {floor2Bathrooms.map((r) => (
                  <RoomCard key={r.n} room={r} />
                ))}
              </div>

              <SectionLabel kicker="Upper Central Corridor" title="Beauty & Wellness Wing" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {beautyRooms.map((r) => (
                  <RoomCard key={r.name} room={r} />
                ))}
              </div>
              <BodySculptingInfo />
            </div>
          )}
        </BuildingShell>

        <StatsStrip items={flagshipStats} />

        <div className="mx-auto mt-16 max-w-5xl rounded-md border border-[color:var(--wt-gold)]/20 bg-[color:var(--wt-ocean)]/60 px-6 py-8 backdrop-blur">
          <div className="mb-6 text-center text-[0.6rem] uppercase tracking-[0.3em] text-[color:var(--wt-gold)]">
            Brand Color Palette
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-5">
            {brandPalette.map((c) => (
              <div key={c.name} className="text-center">
                <div
                  className="mx-auto h-14 w-14 rounded-full border border-white/10 shadow-lg"
                  style={{ backgroundColor: c.color }}
                />
                <div className="mt-3 font-display text-sm text-[color:var(--wt-white)]">{c.name}</div>
                <div className="mt-1 text-[0.55rem] uppercase tracking-[0.15em] text-[#8FB8D4]">
                  {c.meaning}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-[color:var(--wt-gold)]/15 pt-6 text-center">
            <div className="font-display text-xs text-[#8FB8D4] italic">
              Where Eastern Wisdom Meets Clinical Science
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[0.55rem] uppercase tracking-[0.24em] text-[color:var(--wt-aurora)]">
              <span>Integrative</span>
              <span className="text-[color:var(--wt-gold)]">·</span>
              <span>Personalized</span>
              <span className="text-[color:var(--wt-gold)]">·</span>
              <span>Technology-Enabled</span>
              <span className="text-[color:var(--wt-gold)]">·</span>
              <span>Physician-Led</span>
            </div>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
