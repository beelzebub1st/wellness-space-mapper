import { AtelierHero } from "@/components/facility/AtelierHero";
import { FlagshipExplorer } from "@/components/facility/FlagshipExplorer";
import { SiteChrome } from "@/components/site/SiteChrome";
import { getSiteGuestName } from "@/lib/auth/site-session";
import { flagshipCopy } from "@/data/flagship";
import reception from "@/assets/reception.jpg";

export default async function FlagshipPage() {
  const siteName = await getSiteGuestName();
  return (
    <SiteChrome active="/" siteName={siteName}>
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
