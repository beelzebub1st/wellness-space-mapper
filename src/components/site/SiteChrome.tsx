"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { InvestorHeaderActions } from "@/components/site/InvestorHeaderActions";

const nav = [
  { href: "/", label: "Flagship" },
  { href: "/joa", label: "JOA" },
  { href: "/kian", label: "KIAN Privé" },
  { href: "/investors", label: "Data Room" },
] as const;

export function SiteChrome({
  children,
  active,
  hideHeader = false,
  siteName,
  investorName,
}: {
  children: ReactNode;
  active?: (typeof nav)[number]["href"];
  hideHeader?: boolean;
  /** First gate — site browse access */
  siteName?: string | null;
  /** Second gate — Investor Data Room */
  investorName?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const showHeaderActions = Boolean(siteName || investorName);

  return (
    <div className="min-h-screen bg-[color:var(--ink)] text-[color:var(--stone)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[color:var(--brass)] focus:px-3 focus:py-2 focus:text-[color:var(--ink)]"
      >
        Skip to content
      </a>
      {!hideHeader && <header className="sticky top-0 z-40 border-b border-[color:var(--brass)]/20 bg-[color:var(--ink)]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-4 py-3.5 sm:px-8">
          <Link
            href="/"
            className="group relative z-10 flex shrink-0 items-center"
            aria-label="Wellness Tech home"
            onClick={() => setOpen(false)}
          >
            <BrandLogo
              variant="full"
              className="h-8 w-auto max-w-[10.5rem] transition-[opacity,filter] duration-300 group-hover:opacity-90 sm:h-9 sm:max-w-[13rem]"
            />
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            <nav className="flex items-center gap-1" aria-label="Primary">
              {nav.map((item) => {
                const isActive = active === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "relative px-3.5 py-2 text-[0.68rem] font-semibold tracking-[0.16em] text-[color:var(--brass)] uppercase after:absolute after:right-3 after:bottom-0 after:left-3 after:h-px after:bg-[color:var(--brass)]"
                        : "px-3.5 py-2 text-[0.68rem] tracking-[0.16em] text-[color:var(--mist)] uppercase transition-colors duration-200 hover:text-[color:var(--stone)]"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            {showHeaderActions ? (
              <InvestorHeaderActions siteName={siteName} investorName={investorName} />
            ) : null}
          </div>

          <button
            type="button"
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-[color:var(--brass)]/35 text-[color:var(--stone)] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1.5" aria-hidden>
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span className={`h-px w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>

        <div
          id="mobile-nav"
          className={`border-t border-[color:var(--brass)]/15 bg-[color:var(--ink)] md:hidden ${open ? "block" : "hidden"}`}
        >
          <nav className="flex flex-col px-4 py-3" aria-label="Mobile">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={
                    isActive
                      ? "border-l-2 border-[color:var(--brass)] px-4 py-3 text-[0.72rem] font-semibold tracking-[0.16em] text-[color:var(--brass)] uppercase"
                      : "border-l-2 border-transparent px-4 py-3 text-[0.72rem] tracking-[0.16em] text-[color:var(--mist)] uppercase"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            {showHeaderActions ? (
              <div className="mt-2 border-t border-[color:var(--brass)]/15 px-4 py-3">
                <InvestorHeaderActions siteName={siteName} investorName={investorName} />
              </div>
            ) : null}
          </nav>
        </div>
      </header>}

      <div id="main">{children}</div>

      <footer className="relative mt-24 overflow-hidden border-t border-[color:var(--brass)]/20">
        <div className="absolute inset-0 bg-[color:var(--ocean)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,146,74,0.12),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-[90rem] gap-10 px-4 py-14 sm:grid-cols-[1.5fr_1fr] sm:px-8">
          <div>
            <BrandLogo variant="full" className="h-11 w-auto" />
            <p className="type-body mt-5 max-w-md text-[color:var(--mist)]">
              Intelligent Health. Limitless You. Facility floor plans for the flagship longevity center, JOA, and
              KIAN Privé — plus a private investor Data Room.
            </p>
          </div>
          <div className="flex flex-col justify-end gap-3 sm:items-end">
            <p className="type-meta text-[color:var(--brass)]">Where Eastern Wisdom Meets Clinical Science</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.62rem] tracking-[0.2em] text-[color:var(--mist)] uppercase sm:justify-end">
              <span>Integrative</span>
              <span className="text-[color:var(--brass)]/50">·</span>
              <span>Personalized</span>
              <span className="text-[color:var(--brass)]/50">·</span>
              <span>Physician-Led</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
