import { AtelierHero } from "@/components/facility/AtelierHero";
import { FacilityWing } from "@/components/facility/FacilityWing";
import { MovementStudioShowcase } from "@/components/facility/MovementStudioShowcase";
import { SiteChrome } from "@/components/site/SiteChrome";
import { getSiteInvestorName } from "@/lib/auth/site-session";
import {
  joaAllocation,
  joaCopy,
  imooveDetail,
  mainFitness,
  treatmentRooms,
  washroom,
} from "@/data/joa";
import { joaMovementCopy, joaMovementPanels } from "@/data/movementStudio";
import joaFitness from "@/assets/joa-fitness.jpg";

export const metadata = {
  title: "JOA by Wellness Tech",
  description: joaCopy.description,
};

export default async function JoaPage() {
  const rooms = [mainFitness, imooveDetail, ...treatmentRooms, washroom];
  const investorName = await getSiteInvestorName();

  return (
    <SiteChrome active="/joa" investorName={investorName}>
      <AtelierHero
        image={joaFitness}
        brand={joaCopy.brand}
        title={joaCopy.title}
        offer={joaCopy.description}
        primaryHref="#spaces"
        primaryLabel="Tour the floor"
        secondaryHref="/"
        secondaryLabel="Flagship"
      />

      <FacilityWing
        id="spaces"
        title="2,600 sq ft single floor"
        meta={joaCopy.tagline}
        lead={joaCopy.subtitle}
        rooms={rooms}
        sliderTitle="JOA rooms"
      >
        <div className="space-y-16">
          <MovementStudioShowcase
            heading={joaMovementCopy.heading}
            lead={joaMovementCopy.lead}
            panels={joaMovementPanels}
          />

          <div className="rounded-sm border border-[color:var(--brass)]/20 bg-[color:var(--ocean)]/60 p-6 sm:p-9">
            <h3 className="font-display text-2xl tracking-tight text-[color:var(--stone)]">Space allocation</h3>
            <div className="mt-7 space-y-4">
              {joaAllocation.map(([label, sf]) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-52 shrink-0 text-[0.62rem] tracking-[0.14em] text-[color:var(--mist)] uppercase sm:w-64">
                    {label}
                  </div>
                  <div className="h-1.5 flex-1 overflow-hidden bg-[color:var(--ink)]">
                    <div
                      className="h-full bg-[color:var(--brass)] transition-[width] duration-700"
                      style={{ width: `${(sf / 2600) * 100}%` }}
                    />
                  </div>
                  <div className="w-16 shrink-0 text-right font-mono text-[0.6rem] text-[color:var(--brass)]">
                    {sf} sf
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FacilityWing>
    </SiteChrome>
  );
}
