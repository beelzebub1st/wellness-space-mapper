import { AtelierHero } from "@/components/facility/AtelierHero";
import { FacilityWing } from "@/components/facility/FacilityWing";
import { SiteChrome } from "@/components/site/SiteChrome";
import { KianServices } from "@/components/KianServices";
import { getSiteInvestorName } from "@/lib/auth/site-session";
import { bathroomFemale, bathroomMale, kianCopy, officeRoom, treatmentRoom } from "@/data/kian";
import kianTreatment from "@/assets/kian-treatment.jpg";

export const metadata = {
  title: "KIAN Privé by Wellness Tech",
  description: kianCopy.description,
};

export default async function KianPage() {
  const rooms = [treatmentRoom, officeRoom, bathroomMale, bathroomFemale];
  const investorName = await getSiteInvestorName();

  return (
    <SiteChrome active="/kian" investorName={investorName}>
      <AtelierHero
        image={kianTreatment}
        brand={kianCopy.brand}
        title={kianCopy.title}
        offer={kianCopy.description}
        primaryHref="#suite"
        primaryLabel="Enter the suite"
        secondaryHref="/joa"
        secondaryLabel="JOA"
      />

      <FacilityWing
        id="suite"
        title={kianCopy.suiteTitle}
        meta={kianCopy.tagline}
        lead={kianCopy.suiteSummary}
        rooms={rooms}
        sliderTitle="Suite rooms"
      >
        <div className="space-y-16">
          <KianServices />
        </div>
      </FacilityWing>
    </SiteChrome>
  );
}
