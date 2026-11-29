import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { AuroraFieldLazy } from "@/components/three/AuroraFieldLazy";

export function AtelierHero({
  image,
  brand,
  title,
  offer,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  image: string | StaticImageData;
  brand?: string;
  title: string;
  offer: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src={image}
        alt={brand ? `${brand} facility` : "Facility photography"}
        fill
        priority
        sizes="100vw"
        className="hero-ken object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(7,19,28,0.88)_0%,rgba(7,19,28,0.55)_48%,rgba(7,19,28,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,19,28,0.88)_0%,transparent_38%,rgba(7,19,28,0.22)_100%)]" />

      <AuroraFieldLazy className="pointer-events-none absolute inset-0 z-[1] opacity-28 mix-blend-screen max-md:opacity-16" />

      <div className="relative z-[2] mx-auto flex min-h-[100svh] max-w-[90rem] flex-col justify-end px-4 pb-16 pt-28 sm:px-8 sm:pb-24">
        <div className="hero-copy max-w-3xl">
          {brand ? (
            <>
              <p className="type-display text-[color:var(--stone)]">{brand}</p>
              <h1 className="type-title mt-5 text-[color:var(--stone)]">{title}</h1>
            </>
          ) : (
            <h1 className="type-display text-[color:var(--stone)]">{title}</h1>
          )}
          <p className="type-lead mt-5 max-w-[36rem] text-[color:var(--mist)]">{offer}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href={primaryHref} className="btn-primary">
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel && (
              <Link href={secondaryHref} className="btn-ghost">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>

        <div className="mt-12 hidden items-center gap-4 text-[color:var(--mist)] sm:flex">
          <span className="h-px w-8 bg-[color:var(--brass)]/55" />
          <span className="type-meta">Explore the floors</span>
        </div>
      </div>
    </section>
  );
}
