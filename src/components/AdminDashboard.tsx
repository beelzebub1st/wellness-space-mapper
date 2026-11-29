import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getInvestorUploadLink, sendMessageToInvestor, updateMeetingStatus } from "@/lib/investor.functions";

type Acct = { id: string; name: string; email: string; company: string; phone: string; job_title: string; investor_type: string; preferred_contact: string };
type Upload = { id: string; account_id: string; title: string; note: string; file_name: string; size_bytes: number; created_at: string };
type Meeting = { id: string; account_id: string; preferred_at: string; alternate_at: string | null; format: string; topic: string; status: string; admin_note: string };
const field = "w-full rounded-sm border border-[#C9A96E]/30 bg-[#0A1E2C] px-3 py-2 text-sm text-[#FAFAFA] focus:border-[#C9A96E] focus:outline-none";
const btn = "rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89658] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2A3D] disabled:opacity-60";
const when = (s: string) => new Date(s).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export function AdminDashboard({ accounts, uploads, meetings }: { accounts: Acct[]; uploads: Upload[]; meetings: Meeting[] }) {
  const router = useRouter();
  const link = useServerFn(getInvestorUploadLink);
  const send = useServerFn(sendMessageToInvestor);
  const setStatus = useServerFn(updateMeetingStatus);
  const [msg, setMsg] = useState<string | null>(null);
  const byId = new Map(accounts.map((a) => [a.id, a]));
  const who = (id: string) => byId.get(id)?.name ?? "Unknown";

  async function onSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const res = await send({ data: { accountId: String(f.get("accountId")), subject: String(f.get("subject")), message: String(f.get("message")) } });
    setMsg(res.ok ? "Message delivered to the investor's inbox." : res.error);
    if (res.ok) form.reset();
  }

  return (
    <div className="mt-10 space-y-10">
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Meeting Requests</h2>
        <div className="space-y-3">
          {meetings.length === 0 && <p className="text-sm text-[#B8D4E8]">No meeting requests yet.</p>}
          {meetings.map((m) => (
            <form key={m.id} onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); await setStatus({ data: { id: m.id, status: String(f.get("status")), admin_note: String(f.get("admin_note") ?? "") } }); await router.invalidate(); }}
              className="grid gap-3 rounded-md bg-[#FBF7EE] p-4 text-sm text-[#1F3A50] sm:grid-cols-[1.5fr_1fr]">
              <div>
                <b>{who(m.account_id)}</b> · {m.format.replace("_", " ")} · <span className="uppercase">{m.status}</span>
                <div className="text-xs">Preferred: {when(m.preferred_at)}{m.alternate_at && ` · Alternate: ${when(m.alternate_at)}`}</div>
                <p className="mt-1 whitespace-pre-wrap">{m.topic}</p>
              </div>
              <div className="space-y-2">
                <select name="status" defaultValue={m.status} className="w-full rounded-sm border border-[#1F3A50]/30 bg-white px-2 py-1.5"><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="declined">Declined</option><option value="cancelled">Cancelled</option></select>
                <input name="admin_note" defaultValue={m.admin_note} placeholder="Note to investor (e.g. Zoom link)" className="w-full rounded-sm border border-[#1F3A50]/30 bg-white px-2 py-1.5" />
                <button className={btn}>Update</button>
              </div>
            </form>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Message an Investor</h2>
        <form onSubmit={onSend} className="grid gap-3 rounded-md border border-[#C9A96E]/30 bg-[#0F2A3D] p-4 sm:grid-cols-2">
          <select name="accountId" required className={field}><option value="">Choose investor…</option>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name} — {a.email}</option>)}</select>
          <input name="subject" required placeholder="Subject" className={field} />
          <textarea name="message" required rows={4} placeholder="Message (appears in their dashboard inbox)" className={`${field} sm:col-span-2`} />
          <button className={btn}>Send</button>
          {msg && <p className="text-sm text-[#B8D4E8]">{msg}</p>}
        </form>
      </section>
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Files Uploaded by Investors</h2>
        <ul className="space-y-2">
          {uploads.length === 0 && <li className="text-sm text-[#B8D4E8]">No uploads yet.</li>}
          {uploads.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-[#FBF7EE] px-4 py-2 text-sm text-[#1F3A50]">
              <span><b>{u.title}</b> · {u.file_name} · from {who(u.account_id)} · {when(u.created_at)}{u.note && <i> — {u.note}</i>}</span>
              <button onClick={async () => { const r = await link({ data: { id: u.id } }); if (r.ok) window.location.href = r.url; }} className="rounded-sm border border-[#1F3A50]/40 px-2 py-1 text-xs uppercase">Download</button>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Investor Profiles</h2>
        <div className="overflow-x-auto rounded-md bg-[#FBF7EE] text-sm text-[#1F3A50]">
          <table className="w-full"><thead><tr className="text-left text-xs uppercase">{["Name", "Company", "Title", "Type", "Phone", "Prefers"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
            <tbody>{accounts.map((a) => <tr key={a.id} className="border-t border-[#1F3A50]/10"><td className="px-3 py-2">{a.name}<div className="text-xs">{a.email}</div></td><td className="px-3 py-2">{a.company || "—"}</td><td className="px-3 py-2">{a.job_title || "—"}</td><td className="px-3 py-2">{a.investor_type || "—"}</td><td className="px-3 py-2">{a.phone || "—"}</td><td className="px-3 py-2">{a.preferred_contact}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
