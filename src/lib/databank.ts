import { marked } from "marked";
import { DATABANK_RAW } from "@/lib/databank.raw";

let cachedHtml: string | null = null;
let cachedToc: { id: string; label: string; level: 1 | 2 }[] | null = null;

function slugify(text: string) {
  return text
    .replace(/<[^>]+>/g, " ")
    .replace(/\*\*/g, "")
    .replace(/<u>|<\/u>/gi, "")
    .replace(/&nbsp;/g, " ")
    .replace(/[^\w\s.-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

function decorateHeadings(html: string) {
  const toc: { id: string; label: string; level: 1 | 2 }[] = [];
  const used = new Map<string, number>();

  const out = html.replace(/<h([12])>([\s\S]*?)<\/h\1>/gi, (_m, levelRaw: string, inner: string) => {
    const level = Number(levelRaw) as 1 | 2;
    const label = inner
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&nbsp;/g, " ")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, " ")
      .trim();
    if (!label) return `<h${level}>${inner}</h${level}>`;
    let id = slugify(label) || `section-${toc.length + 1}`;
    const n = (used.get(id) ?? 0) + 1;
    used.set(id, n);
    if (n > 1) id = `${id}-${n}`;
    toc.push({ id, label, level });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });

  return { html: out, toc };
}

/** Bundled source — never depends on filesystem at runtime (Vercel-safe). */
export function getDataBankRaw(): string {
  return DATABANK_RAW;
}

export function getDataBankHtml(): string {
  if (!cachedHtml) {
    const raw = getDataBankRaw();
    const parsed = marked.parse(raw, { async: false }) as string;
    const { html, toc } = decorateHeadings(parsed);
    cachedHtml = html;
    cachedToc = toc;
  }
  return cachedHtml;
}

export function getDataBankToc() {
  if (!cachedToc) getDataBankHtml();
  return cachedToc ?? [];
}
