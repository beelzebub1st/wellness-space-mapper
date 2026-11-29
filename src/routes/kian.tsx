import { createFileRoute } from "@tanstack/react-router";

import { LocationTabs } from "@/components/LocationTabs";
import { KianServices } from "@/components/KianServices";
import { SiteShell, FacilityHero, BuildingShell } from "@/components/SiteShell";
import { RoomCard } from "@/components/facility/RoomCard";
import { SectionLabel } from "@/components/facility/SectionLabel";
import { StatsStrip } from "@/components/facility/StatsStrip";
import {
  bathroomFemale,
  bathroomMale,
  kianCopy,
  kianStats,
  officeRoom,
  treatmentRoom,
} from "@/data/kian";

export const Route = createFileRoute("/kian")({
  head: () => ({
    meta: [
      { title: "KIAN Privé by Wellness Tech — Private Suite Floor Plan" },
      {
        name: "description",
        content:
          "KIAN Privé by Wellness Tech is an established clinic specializing in lymphatic drainage and a concierge location offering onsite and concierge services to the attached fitness center and other wellness tenants in the building.",
      },
      { property: "og:title", content: "KIAN Privé by Wellness Tech — Private Suite Floor Plan" },
      {
        property: "og:description",
        content:
          "KIAN Privé by Wellness Tech: an established clinic specializing in lymphatic drainage and a concierge location offering onsite and concierge services to the attached fitness center and other wellness tenants in the building.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KianFloorPlan,
});

function KianFloorPlan() {
  return (
    <SiteShell>
      <FacilityHero
        brand={kianCopy.brand}
        title={kianCopy.title}
        tagline={kianCopy.tagline}
        subtitle={kianCopy.subtitle}
        description={kianCopy.description}
      >
        <LocationTabs variant="teal" />
      </FacilityHero>

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-light tracking-wide sm:text-3xl">
            {kianCopy.suiteTitle}
          </h2>
          <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-[color:var(--wt-aurora)]">
            {kianCopy.suiteSummary}
          </p>
        </div>

        <BuildingShell>
          <div className="space-y-8">
            <SectionLabel kicker="Front Suite" title="Treatment & Consultation" />
            <div className="grid grid-cols-1 gap-4">
              <RoomCard room={treatmentRoom} />
            </div>

            <SectionLabel kicker="Connected Door" title="Private Executive Office" />
            <div className="grid grid-cols-1 gap-4">
              <RoomCard room={officeRoom} />
            </div>

            <SectionLabel kicker="Facilities" title="Restrooms" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RoomCard room={bathroomMale} />
              <RoomCard room={bathroomFemale} />
            </div>
          </div>
        </BuildingShell>

        <KianServices />

        <StatsStrip items={kianStats} columns="grid-cols-2 sm:grid-cols-4" />
      </main>
    </SiteShell>
  );
}
