import { createFileRoute } from "@tanstack/react-router";

import { LocationTabs } from "@/components/LocationTabs";
import { JoaFitnessInfo } from "@/components/JoaFitnessInfo";
import { SiteShell, FacilityHero, BuildingShell } from "@/components/SiteShell";
import { RoomCard } from "@/components/facility/RoomCard";
import { SectionLabel } from "@/components/facility/SectionLabel";
import { StatsStrip } from "@/components/facility/StatsStrip";
import {
  imooveDetail,
  joaAllocation,
  joaCopy,
  joaStats,
  mainFitness,
  treatmentRooms,
  washroom,
} from "@/data/joa";

export const Route = createFileRoute("/joa")({
  head: () => ({
    meta: [
      { title: "JOA by Wellness Tech — Satellite Office Floor Plan" },
      {
        name: "description",
        content:
          "JOA by Wellness Tech is an established west coast partnership location serving the Orange County and Los Angeles area. A full-service clinic for prevention, treatment, and lifelong wellness.",
      },
      { property: "og:title", content: "JOA by Wellness Tech — Satellite Office Floor Plan" },
      {
        property: "og:description",
        content:
          "JOA by Wellness Tech: an established west coast partnership location serving Orange County and Los Angeles. Single-floor 2,600 sq ft build-out with iMoove®, 3 treatment rooms, and one washroom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JoaFloorPlan,
});

function JoaFloorPlan() {
  return (
    <SiteShell>
      <FacilityHero
        brand={joaCopy.brand}
        title={joaCopy.title}
        tagline={joaCopy.tagline}
        subtitle={joaCopy.subtitle}
        description={joaCopy.description}
      >
        <LocationTabs variant="teal" />
      </FacilityHero>

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-8">
        <BuildingShell>
          <div className="space-y-8">
            <SectionLabel kicker="Center Floor" title="Main Fitness Room · Reformer Pilates & iMoove®" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RoomCard room={mainFitness} />
              <RoomCard room={imooveDetail} />
            </div>
            <JoaFitnessInfo />

            <SectionLabel kicker="Clinical Corridor" title="Treatment Rooms" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {treatmentRooms.map((r) => (
                <RoomCard key={r.n} room={r} />
              ))}
            </div>

            <SectionLabel kicker="Guest Amenity" title="Washroom" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <RoomCard room={washroom} />
            </div>
          </div>
        </BuildingShell>

        <StatsStrip items={joaStats} columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" />

        <div className="mx-auto mt-16 max-w-4xl rounded-md border border-[color:var(--wt-gold)]/20 bg-[color:var(--wt-ocean)]/60 px-6 py-8 backdrop-blur">
          <div className="mb-6 text-center text-[0.6rem] uppercase tracking-[0.3em] text-[color:var(--wt-gold)]">
            Space Allocation · 2,600 Sq Ft
          </div>
          <div className="space-y-3">
            {joaAllocation.map(([label, sf]) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-56 shrink-0 text-[0.6rem] uppercase tracking-[0.16em] text-[color:var(--wt-mist)]">
                  {label}
                </div>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[color:var(--wt-ink)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[color:var(--wt-aurora)] to-[color:var(--wt-gold)]"
                    style={{ width: `${(sf / 2600) * 100}%` }}
                  />
                </div>
                <div className="w-20 shrink-0 text-right font-mono text-[0.6rem] text-[color:var(--wt-gold)]">
                  {sf} sf
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
