import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getPortalExtras, getDocumentLink, sendInvestorMessage } from "@/lib/investor.functions";

type Doc = { id: string; title: string; description: string; file_name: string; size_bytes: number; created_at: string };
type Funding = { goal: number; raised: number; investor_count: number; updated_at: string };

export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const fundingPercent = (raised: number, goal: number) => (goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0);
const card = "rounded-md border border-[#C9A96E]/30 bg-[#0F2A3D] p-6";
const label = "text-[0.6rem] uppercase tracking-[0.3em] text-[#C9A96E]";

export function InvestorExtras() {
  const load = useServerFn(getPortalExtras);
  const [data, setData] = useState<{ docs: Doc[]; funding: Funding } | null>(null);
  useEffect(() => { load().then((r) => r.ok && setData({ docs: r.docs, funding: r.funding as Funding })).catch(() => {}); }, [load]);
  if (!data) return null;
  return (
    <div className="mb-8 space-y-6">
      <FundingTracker f={data.funding} />
      <div className="grid gap-6 md:grid-cols-2">
        <Documents docs={data.docs} />
        <ContactForm />
      </div>
    </div>
  );
}

function FundingTracker({ f }: { f: Funding }) {
  const pct = fundingPercent(Number(f.raised), Number(f.goal));
  return (
    <section className={card}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div><div className={label}>Funding Progress</div><div className="mt-2 font-serif text-3xl text-[#FAFAFA]">{usd(Number(f.raised))} <span className="text-base text-[#B8D4E8]">of {usd(Number(f.goal))}</span></div></div>
        <div className="font-serif text-4xl text-[#C9A96E]">{pct}%</div>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#0A1E2C]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-[#7BA8C9] to-[#C9A96E]" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#B8D4E8]">
        <span>{f.investor_count} investor{f.investor_count === 1 ? "" : "s"} committed · {usd(Math.max(0, Number(f.goal) - Number(f.raised)))} remaining</span>
        <span>Updated {new Date(f.updated_at).toLocaleDateString()}</span>
      </div>
    </section>
  );
}

function Documents({ docs }: { docs: Doc[] }) {
  const link = useServerFn(getDocumentLink);
  const [err, setErr] = useState<string | null>(null);
  async function download(id: string) {
    setErr(null);
    const w = window.open("", "_blank");
    const r = await link({ data: { id } });
    if (r.ok) { if (w) w.location.href = r.url; else window.location.href = r.url; window.__lovableEvents?.track?.("project.investor_document_downloaded", {}); }
    else { w?.close(); setErr(r.error); }
  }
  return (
    <section className={card}>
      <div className={label}>Documents</div>
      <ul className="mt-4 space-y-3">
        {docs.length === 0 && <li className="text-sm text-[#B8D4E8]">Documents will appear here soon.</li>}
        {docs.map((d) => (
          <li key={d.id} className="flex items-start justify-between gap-3 border-b border-[#C9A96E]/15 pb-3">
            <div><div className="text-sm font-semibold text-[#FAFAFA]">{d.title}</div>
              {d.description && <div className="text-xs text-[#B8D4E8]">{d.description}</div>}
              <div className="text-[0.65rem] text-[#7BA8C9]">{d.file_name} · {(d.size_bytes / 1024 / 1024).toFixed(1)} MB</div></div>
            <button onClick={() => download(d.id)} className="shrink-0 rounded-sm border border-[#C9A96E]/50 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-[#C9A96E] hover:bg-[#C9A96E]/10">Download</button>
          </li>
        ))}
      </ul>
      {err && <p className="mt-2 text-sm text-[#E8A8A8]">{err}</p>}
    </section>
  );
}

function ContactForm() {
  const send = useServerFn(sendInvestorMessage);
  const [state, setState] = useState<{ busy?: boolean; msg?: string; err?: string }>({});
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; const f = new FormData(form);
    setState({ busy: true });
    const r = await send({ data: { subject: String(f.get("subject")), message: String(f.get("message")) } });
    window.__lovableEvents?.track?.("project.investor_message_sent", { result: r.ok ? "sent" : "failed" });
    if (r.ok) { form.reset(); setState({ msg: "Thank you — your message has been sent to the Wellness Tech team." }); }
    else setState({ err: r.error });
  }
  const field = "w-full rounded-sm border border-[#C9A96E]/30 bg-[#0A1E2C] px-3 py-2 text-sm text-[#FAFAFA] placeholder:text-[#7BA8C9]/60 focus:border-[#C9A96E] focus:outline-none";
  return (
    <form onSubmit={onSubmit} className={`${card} space-y-3`}>
      <div className={label}>Contact Investor Relations</div>
      <input name="subject" required maxLength={150} placeholder="Subject" className={field} />
      <textarea name="message" required maxLength={3000} rows={5} placeholder="Your message" className={field} />
      {state.msg && <p className="text-sm text-[#B8D4E8]">{state.msg}</p>}
      {state.err && <p className="text-sm text-[#E8A8A8]">{state.err}</p>}
      <button disabled={state.busy} className="w-full rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89658] py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0F2A3D] disabled:opacity-60">{state.busy ? "Sending…" : "Send Message"}</button>
    </form>
  );
}
