import { AtelierHero } from "@/components/facility/AtelierHero";
import { FlagshipExplorer } from "@/components/facility/FlagshipExplorer";
import { SiteChrome } from "@/components/site/SiteChrome";
import { getSiteInvestorName } from "@/lib/auth/site-session";
import { flagshipCopy } from "@/data/flagship";
import reception from "@/assets/reception.jpg";

export default async function FlagshipPage() {
  const investorName = await getSiteInvestorName();
  return (
    <SiteChrome active="/" investorName={investorName}>
      <AtelierHero
        image={reception}
        brand={flagshipCopy.brand}
        title={flagshipCopy.tagline}
        offer={flagshipCopy.description}
        primaryHref="#floors"
        primaryLabel="Explore floors"
        secondaryHref="/investors"
        secondaryLabel="Data Room"
      />

      <div id="floors">
        <FlagshipExplorer />
      </div>
    </SiteChrome>
  );
}
