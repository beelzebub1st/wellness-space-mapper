import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/", label: "Flagship", exact: true },
  { to: "/joa", label: "JOA", exact: true },
  { to: "/kian", label: "KIAN Privé", exact: true },
  { to: "/investors", label: "Data Room", exact: true },
] as const;

export function SiteShell({
  children,
  footer = true,
}: {
  children: ReactNode;
  footer?: boolean;
}) {
  return (
    <div className="wt-site min-h-screen bg-[color:var(--wt-ink)] text-[color:var(--wt-white)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[color:var(--wt-gold)] focus:px-3 focus:py-2 focus:text-[color:var(--wt-ink)]"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-[color:var(--wt-gold)]/20 bg-[color:var(--wt-ink)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Link to="/" className="group flex min-w-0 flex-col">
            <span className="font-display text-sm tracking-[0.28em] text-[color:var(--wt-gold)] uppercase transition-colors group-hover:text-[#E8D5A8]">
              Wellness Tech
            </span>
            <span className="truncate text-[0.55rem] tracking-[0.18em] text-[color:var(--wt-aurora)] uppercase">
              The Wellness Tech Group
            </span>
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-1 sm:gap-2" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                activeProps={{
                  className:
                    "bg-[color:var(--wt-gold)] text-[color:var(--wt-ink)] shadow-[0_8px_24px_-8px_rgba(201,169,110,0.55)]",
                }}
                inactiveProps={{
                  className:
                    "text-[color:var(--wt-mist)] hover:bg-[color:var(--wt-ocean)] hover:text-[color:var(--wt-white)]",
                }}
                className="rounded-sm px-2.5 py-1.5 text-[0.6rem] tracking-[0.16em] uppercase transition-colors sm:px-3 sm:text-[0.65rem]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div id="main">{children}</div>
      {footer && (
        <footer className="border-t border-[color:var(--wt-gold)]/20 bg-[color:var(--wt-ocean)]/40 px-4 py-10 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-display text-lg text-[color:var(--wt-gold)]">Wellness Tech</div>
              <p className="mt-1 max-w-md text-sm text-[color:var(--wt-mist)]">
                Intelligent Health. Limitless You. — Where Eastern Wisdom Meets Clinical Science.
              </p>
            </div>
            <p className="text-[0.6rem] tracking-[0.2em] text-[color:var(--wt-aurora)] uppercase">
              Integrative · Personalized · Technology-Enabled · Physician-Led
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

export function FacilityHero({
  brand,
  title,
  tagline,
  subtitle,
  description,
  pillars,
  children,
}: {
  brand: string;
  title: string;
  tagline: string;
  subtitle: string;
  description: string;
  pillars?: readonly string[];
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden px-6 pt-12 pb-10 text-center sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-[color:var(--wt-ocean)] via-[color:var(--wt-ink)] to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[color:var(--wt-aurora)]/15 blur-3xl" />
      <div className="relative">
        <div className="font-display text-sm font-light tracking-[0.4em] text-[color:var(--wt-gold)] uppercase">
          {brand}
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-wide sm:text-6xl">
          {title}
        </h1>
        <div className="mx-auto mt-5 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-[color:var(--wt-gold)]" />
          <span className="font-display text-xs tracking-wide text-[#8FB8D4] italic">{tagline}</span>
          <div className="h-px w-10 bg-[color:var(--wt-gold)]" />
        </div>
        <p className="mt-4 text-[0.65rem] tracking-[0.24em] text-[color:var(--wt-aurora)] uppercase">
          {subtitle}
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[color:var(--wt-mist)]">
          {description}
        </p>
        {pillars && (
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2">
            {pillars.map((p) => (
              <span key={p} className="text-[0.6rem] tracking-[0.22em] text-[color:var(--wt-mist)] uppercase">
                <span className="mr-2 text-[color:var(--wt-gold)]">◆</span>
                {p}
              </span>
            ))}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}

export function BuildingShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-md border-2 border-[color:var(--wt-gold)]/30 bg-gradient-to-b from-[color:var(--wt-ocean)] to-[color:var(--wt-ink)] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:p-8">
      <div className="pointer-events-none absolute inset-1.5 rounded-md border border-[color:var(--wt-aurora)]/15" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[80%] -translate-x-1/2 rounded-full bg-[color:var(--wt-aurora)]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-[50%] rounded-full bg-[color:var(--wt-purple)]/10 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}
