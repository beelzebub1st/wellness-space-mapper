import { Link } from "@tanstack/react-router";

const locations = [
  { to: "/", label: "Flagship Location", shortLabel: "Flagship", exact: true },
  { to: "/joa", label: "JOA by Wellness Tech", shortLabel: "JOA", exact: true },
  { to: "/kian", label: "KIAN Privé by Wellness Tech", shortLabel: "KIAN Privé", exact: true },
  { to: "/investors", label: "Data Room", shortLabel: "Data Room", exact: true },
];

type LocationTabsProps = {
  variant?: "teal" | "charcoal";
};

export function LocationTabs({ variant = "teal" }: LocationTabsProps) {
  const isCharcoal = variant === "charcoal";

  const containerClasses = isCharcoal
    ? "border-[#8C8C8C]/35 bg-[#2A2A2A]/50"
    : "border-[color:var(--wt-gold)]/35 bg-[color:var(--wt-ocean)]/50";

  const inactiveClasses = isCharcoal
    ? "text-[#9A9A9A] hover:text-[#E8D5A8] hover:bg-[#8C8C8C]/10"
    : "text-[color:var(--wt-aurora)] hover:text-[#E8D5A8] hover:bg-[color:var(--wt-aurora)]/10";

  const activeClasses =
    "bg-gradient-to-r from-[color:var(--wt-gold)] to-[color:var(--wt-gold-deep)] font-bold text-[color:var(--wt-ink)] shadow-[0_0_22px_rgba(201,169,110,0.45)] ring-1 ring-inset ring-[#E8D5A8]/60 before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2 before:h-[3px] before:w-6 before:rounded-b-sm before:bg-[#FAF8F4]/90";

  return (
    <div
      className={`mx-auto mt-8 flex max-w-2xl overflow-hidden rounded-sm border ${containerClasses} backdrop-blur`}
    >
      {locations.map((loc) => (
        <Link
          key={loc.to}
          to={loc.to}
          activeProps={{ className: activeClasses }}
          inactiveProps={{ className: inactiveClasses }}
          activeOptions={{ exact: loc.exact }}
          className="relative min-w-0 flex-1 py-3 text-center text-[0.6rem] uppercase tracking-[0.18em] transition-all sm:text-[0.68rem] sm:tracking-[0.2em]"
        >
          <span className="hidden px-1 sm:inline">{loc.label}</span>
          <span className="px-1 sm:hidden">{loc.shortLabel}</span>
        </Link>
      ))}
    </div>
  );
}
