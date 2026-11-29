import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { updateFunding, uploadInvestorDocument, deleteInvestorDocument } from "@/lib/investor.functions";

type Doc = { id: string; title: string; description: string; file_name: string; size_bytes: number; created_at: string };
type Msg = { id: string; name: string; email: string; subject: string; message: string; created_at: string };
const field = "w-full rounded-sm border border-[#C9A96E]/30 bg-[#0A1E2C] px-3 py-2 text-sm focus:border-[#C9A96E] focus:outline-none";
const btn = "rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89658] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2A3D] disabled:opacity-60";

function toBase64(file: File) {
  return new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] ?? ""); r.onerror = rej; r.readAsDataURL(file); });
}

export function AdminExtras({ docs, funding, messages }: { docs: Doc[]; funding: { goal: number; raised: number; investor_count: number }; messages: Msg[] }) {
  const router = useRouter();
  const saveFunding = useServerFn(updateFunding);
  const upload = useServerFn(uploadInvestorDocument);
  const remove = useServerFn(deleteInvestorDocument);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onFunding(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const r = await saveFunding({ data: { goal: Number(f.get("goal")), raised: Number(f.get("raised")), investor_count: Number(f.get("investor_count")) } });
    setMsg(r.ok ? "Funding progress updated." : r.error); if (r.ok) await router.invalidate();
  }
  async function onUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); const file = f.get("file") as File | null;
    if (!file || !file.size) return setMsg("Choose a file.");
    if (file.size > 15 * 1024 * 1024) return setMsg("File must be 15 MB or smaller.");
    setBusy(true);
    const r = await upload({ data: { title: String(f.get("title")), description: String(f.get("description") ?? ""), fileName: file.name, contentType: file.type, base64: await toBase64(file) } });
    setBusy(false); setMsg(r.ok ? "Document uploaded." : r.error);
    if (r.ok) { form.reset(); await router.invalidate(); }
  }

  return (
    <div className="mb-12 space-y-10">
      {msg && <p className="text-sm text-[#B8D4E8]">{msg}</p>}
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Funding Progress</h2>
        <form onSubmit={onFunding} className="grid gap-3 rounded-md border border-[#C9A96E]/30 bg-[#0F2A3D] p-4 sm:grid-cols-4">
          <label className="text-xs text-[#B8D4E8]">Goal ($)<input name="goal" type="number" min={1} defaultValue={funding.goal} className={field} /></label>
          <label className="text-xs text-[#B8D4E8]">Raised ($)<input name="raised" type="number" min={0} defaultValue={funding.raised} className={field} /></label>
          <label className="text-xs text-[#B8D4E8]">Investors<input name="investor_count" type="number" min={0} defaultValue={funding.investor_count} className={field} /></label>
          <button className={`${btn} self-end py-2.5`}>Save</button>
        </form>
      </section>
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Investor Documents</h2>
        <form onSubmit={onUpload} className="grid gap-3 rounded-md border border-[#C9A96E]/30 bg-[#0F2A3D] p-4 sm:grid-cols-2">
          <input name="title" required placeholder="Title (e.g. Pitch Deck)" className={field} />
          <input name="description" placeholder="Short description (optional)" className={field} />
          <input name="file" type="file" required className="text-sm text-[#B8D4E8]" />
          <button disabled={busy} className={btn}>{busy ? "Uploading…" : "Upload Document"}</button>
        </form>
        <ul className="mt-3 space-y-2">
          {docs.length === 0 && <li className="text-sm text-[#B8D4E8]">No documents yet.</li>}
          {docs.map((d) => (
            <li key={d.id} className="flex items-center justify-between rounded-md bg-[#FBF7EE] px-4 py-2 text-sm text-[#1F3A50]">
              <span><b>{d.title}</b> · {d.file_name}</span>
              <button onClick={async () => { if (!confirm(`Delete "${d.title}"?`)) return; await remove({ data: { id: d.id } }); await router.invalidate(); }} className="rounded-sm border border-[#1F3A50]/40 px-2 py-1 text-xs uppercase">Delete</button>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Investor Messages</h2>
        <div className="space-y-3">
          {messages.length === 0 && <p className="text-sm text-[#B8D4E8]">No messages yet.</p>}
          {messages.map((m) => (
            <div key={m.id} className="rounded-md bg-[#FBF7EE] p-4 text-sm text-[#1F3A50]">
              <div className="flex flex-wrap justify-between gap-2"><b>{m.subject}</b><span className="text-xs">{new Date(m.created_at).toLocaleString()}</span></div>
              <div className="text-xs">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a></div>
              <p className="mt-2 whitespace-pre-wrap">{m.message}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
