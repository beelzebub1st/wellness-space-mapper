export function SectionLabel({ title, kicker }: { title: string; kicker: string }) {
  return (
    <div className="my-8 flex items-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[color:var(--wt-gold)]/40" />
      <div className="text-center">
        <div className="text-[0.6rem] uppercase tracking-[0.28em] text-[color:var(--wt-gold)]">{kicker}</div>
        <div className="mt-1 font-display text-xl font-light tracking-wide text-[#FAF8F4]">{title}</div>
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[color:var(--wt-gold)]/40" />
    </div>
  );
}
