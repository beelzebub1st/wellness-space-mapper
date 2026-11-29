export function StatsStrip({ items, columns }: { items: [string, string][]; columns?: string }) {
  return (
    <div
      className={`mx-auto mt-16 grid max-w-5xl gap-px overflow-hidden rounded-sm border border-[color:var(--wt-gold)]/25 bg-[color:var(--wt-gold)]/25 ${
        columns ?? "grid-cols-2 sm:grid-cols-4 lg:grid-cols-5"
      }`}
    >
      {items.map(([n, l]) => (
        <div key={l} className="bg-[color:var(--wt-ocean)] px-4 py-6 text-center">
          <div className="font-display text-3xl font-light leading-none text-[color:var(--wt-gold)] sm:text-4xl">
            {n}
          </div>
          <div className="mt-2 text-[0.55rem] uppercase tracking-[0.2em] text-[#8FB8D4]">{l}</div>
        </div>
      ))}
    </div>
  );
}
