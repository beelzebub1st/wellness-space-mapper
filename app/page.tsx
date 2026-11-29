import { AtelierHero } from "@/components/facility/AtelierHero";
import { FlagshipExplorer } from "@/components/facility/FlagshipExplorer";
import { SiteChrome } from "@/components/site/SiteChrome";
import { flagshipCopy } from "@/data/flagship";
import reception from "@/assets/reception.jpg";

export default function FlagshipPage() {
  return (
    <SiteChrome active="/">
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
