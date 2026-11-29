"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { AuroraFieldLazy } from "@/components/three/AuroraFieldLazy";

const nav = [
  { href: "/", label: "Flagship" },
  { href: "/joa", label: "JOA" },
  { href: "/kian", label: "KIAN Privé" },
  { href: "/investors", label: "Data Room" },
] as const;

const depthLabels = ["Surface", "Floor 1", "Floor 2"] as const;

/** Depth Chamber Dive — measured strips + live hit targets + Three.js currents */
export function DepthChamberHero({
  active = "/",
  depthStage: initialStage = 1,
}: {
  active?: (typeof nav)[number]["href"];
  depthStage?: 0 | 1 | 2;
}) {
  const [depthStage, setDepthStage] = useState<0 | 1 | 2>(initialStage);
  const [entered, setEntered] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setEntered(true);
      return;
    }
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const setDepth = (next: 0 | 1 | 2) => startTransition(() => setDepthStage(next));
  const dive = () => setDepth(((depthStage + 1) % 3) as 0 | 1 | 2);

  return (
    <section className="depth-chamber relative w-full bg-[color:var(--ink)]" aria-label="Flagship depth chamber" data-depth={depthStage}>
      <div className="comp-frame depth-chamber__frame mx-auto">
        <AuroraFieldLazy
          className={`pointer-events-none absolute inset-0 z-0 mix-blend-screen transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            depthStage === 0 ? "opacity-28" : depthStage === 1 ? "opacity-48" : "opacity-66"
          }`}
        />

        <div
          className={`r-reception-plate-view z-[1] overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${entered ? "hero-ken" : ""}`}
          style={{ transform: `translateY(${depthStage * 6}px) scale(${1 + depthStage * 0.015})` }}
        >
          <Image src="/plates/reception-plate-view.png" alt="Flagship reception lounge" fill priority sizes="(max-width: 1280px) 50vw, 512px" className="object-contain object-right" />
        </div>
        <div className="r-reception-plate-frame z-[2] overflow-hidden">
          <Image src="/plates/reception-plate-frame.png" alt="" fill priority sizes="(max-width: 1280px) 55vw, 640px" className="object-contain object-right" />
        </div>

        <div className="r-header z-[3] overflow-hidden">
          <Image src="/plates/header-strip.png" alt="" fill sizes="1600px" className="object-cover object-top" priority />
        </div>

        <Link href="/" className="r-logo-word z-20 block" aria-label="Wellness Tech home">
          <Image src="/plates/logo-word-strip.png" alt="Wellness Tech" fill sizes="216px" className="object-contain object-left-top" priority />
        </Link>

        <nav className="r-nav z-20 grid grid-cols-4 items-center" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "page" : undefined}
              className="flex h-full items-center justify-center text-[0] text-transparent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <h1 className="r-headline z-10 m-0 px-[3%] pt-2 font-[family-name:var(--font-display)] text-[clamp(2.5rem,5.5vw,4.375rem)] leading-[1.05] font-normal tracking-[-0.02em] text-[color:var(--stone)]">
          Intelligent Health. Limitless You.
        </h1>

        <div className="r-offer z-10 overflow-hidden">
          <Image
            src="/plates/offer-strip.png"
            alt="Wellness Tech is the flagship full-service longevity and research facility. Explore real rooms. Enter data. Understand you."
            fill
            sizes="512px"
            className="object-fill"
          />
        </div>

        <button type="button" onClick={dive} className="r-cta-explore z-30 block cursor-pointer overflow-hidden border-0 bg-transparent p-0" aria-label="Explore floors">
          <Image src="/plates/cta-explore-strip.png" alt="Explore floors" fill sizes="221px" className="object-fill" />
        </button>
        <Link href="/investors" className="r-cta-data z-30 block overflow-hidden" aria-label="Data Room">
          <Image src="/plates/cta-data-strip.png" alt="Data Room" fill sizes="210px" className="object-fill" />
        </Link>

        <div className="r-depth-axis z-10 overflow-hidden" aria-label="Depth stages" role="listbox" aria-activedescendant={`depth-${depthStage}`}>
          <Image src="/plates/depth-axis-strip.png" alt="" fill sizes="84px" className="object-fill" />
          <div className="absolute inset-0 flex flex-col justify-between py-2">
            {depthLabels.map((label, i) => (
              <button
                key={label}
                type="button"
                id={`depth-${i}`}
                role="option"
                aria-selected={depthStage === i}
                aria-label={label}
                onClick={() => setDepth(i as 0 | 1 | 2)}
                className="h-1/3 w-full cursor-pointer border-0 bg-transparent"
              />
            ))}
          </div>
        </div>

        <div className="r-room-rail z-10 overflow-hidden">
          <Link href="#floors" className="relative block h-full w-full">
            <Image src="/plates/room-rail-strip.png" alt="Room rail" fill sizes="1600px" className="object-cover object-top" />
          </Link>
        </div>
      </div>
    </section>
  );
}
