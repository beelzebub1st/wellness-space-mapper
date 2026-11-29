"use client";

type TocItem = { id: string; label: string; level: 1 | 2 };

export function DataBankReader({
  html,
  toc,
}: {
  html: string;
  toc: TocItem[];
}) {
  const nav = toc.filter((t) => t.level === 1 || /^\d+\./.test(t.label) || t.label.length < 80).slice(0, 40);

  return (
    <div className="databank-shell">
      <aside className="databank-toc" aria-label="Data Room sections">
        <p className="type-meta text-[color:var(--brass)]">Contents</p>
        <nav className="mt-4 space-y-1.5">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                item.level === 1
                  ? "block text-[0.78rem] leading-snug text-[color:var(--stone)] hover:text-[color:var(--brass)]"
                  : "block pl-3 text-[0.72rem] leading-snug text-[color:var(--mist)] hover:text-[color:var(--brass)]"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="/investors/databank.pdf"
          className="mt-8 inline-flex w-full items-center justify-center border border-[color:var(--brass)]/45 bg-[color:var(--brass)] px-3 py-2.5 text-[0.65rem] font-semibold tracking-[0.14em] text-[color:var(--ink)] uppercase hover:bg-[color:var(--brass-deep)]"
        >
          Download PDF
        </a>
      </aside>

      <article
        className="databank portal-readout portal-readout--wide"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
