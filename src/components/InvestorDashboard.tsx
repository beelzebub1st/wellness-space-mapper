import { useEffect, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  getInvestorDashboard, updateInvestorProfile, uploadMyDocument, getMyUploadLink, deleteMyUpload,
  markInboxRead, sendInvestorMessage, requestMeeting, cancelMeeting,
} from "@/lib/investor.functions";

const field =
  "w-full rounded-sm border border-[color:var(--wt-gold)]/30 bg-[color:var(--wt-ink)] px-3 py-2 text-sm text-[color:var(--wt-white)] placeholder:text-[color:var(--wt-aurora)]/60 focus:border-[color:var(--wt-gold)] focus:outline-none";
const btn =
  "rounded-sm bg-gradient-to-r from-[color:var(--wt-gold)] to-[color:var(--wt-gold-deep)] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--wt-ink)] disabled:opacity-60";
const card = "rounded-md border border-[color:var(--wt-gold)]/25 bg-[color:var(--wt-ocean)] p-5";
const label = "block text-[0.65rem] uppercase tracking-[0.18em] text-[color:var(--wt-aurora)]";

type DashData = {
  profile: { name: string; email: string; company: string; phone: string; job_title: string; investor_type: string; preferred_contact: string };
  uploads: { id: string; title: string; note: string; file_name: string; size_bytes: number; created_at: string }[];
  inbox: { id: string; subject: string; message: string; direction: string; read_at: string | null; created_at: string }[];
  meetings: { id: string; preferred_at: string; alternate_at: string | null; format: string; topic: string; status: string; admin_note: string }[];
};
type Tab = "overview" | "profile" | "documents" | "inbox" | "meetings";

function toBase64(file: File) {
  return new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] ?? ""); r.onerror = rej; r.readAsDataURL(file); });
}
const fmtSize = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const when = (s: string) => new Date(s).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export function InvestorDashboard({ overview }: { overview: ReactNode }) {
  const [tab, setTab] = useState<Tab>("overview");
  const fetchDash = useServerFn(getInvestorDashboard);
  const { data } = useQuery({ queryKey: ["investor-dashboard"], queryFn: () => fetchDash() });
  const raw = data as unknown as ({ ok: true } & DashData) | { ok: false } | undefined;
  const dash = raw && raw.ok ? raw : null;
  const unread = dash?.inbox.filter((m) => m.direction === "to_investor" && !m.read_at).length ?? 0;
  const upcoming = dash?.meetings.filter((m) => m.status === "pending" || m.status === "confirmed").length ?? 0;

  const tabs: { id: Tab; label: string; badge?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "profile", label: "Profile" },
    { id: "documents", label: "My Documents" },
    { id: "inbox", label: "Inbox", badge: unread },
    { id: "meetings", label: "Meetings", badge: upcoming },
  ];

  return (
    <div>
      <nav
        className="mb-6 flex gap-1 overflow-x-auto border-b border-[color:var(--wt-gold)]/25"
        aria-label="Investor dashboard"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-current={tab === t.id ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-xs uppercase tracking-[0.18em] ${
              tab === t.id
                ? "border-[color:var(--wt-gold)] font-bold text-[color:var(--wt-gold)]"
                : "border-transparent text-[color:var(--wt-mist)] hover:text-[color:var(--wt-white)]"
            }`}
          >
            {t.label}
            {t.badge ? (
              <span className="ml-2 rounded-full bg-[color:var(--wt-gold)] px-1.5 py-0.5 text-[0.6rem] text-[color:var(--wt-ink)]">
                {t.badge}
              </span>
            ) : null}
          </button>
        ))}
      </nav>
      {tab === "overview" && overview}
      {tab !== "overview" && !dash && <p className="text-sm text-[#B8D4E8]">Loading…</p>}
      {dash && tab === "profile" && <Profile p={dash.profile} />}
      {dash && tab === "documents" && <Documents uploads={dash.uploads} />}
      {dash && tab === "inbox" && <Inbox inbox={dash.inbox} unread={unread} />}
      {dash && tab === "meetings" && <Meetings meetings={dash.meetings} />}
    </div>
  );
}

function useRefresh() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: ["investor-dashboard"] });
}

function Profile({ p }: { p: { name: string; email: string; company: string; phone: string; job_title: string; investor_type: string; preferred_contact: string } }) {
  const save = useServerFn(updateInvestorProfile);
  const refresh = useRefresh();
  const [msg, setMsg] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "");
    const res = await save({ data: { name: g("name"), company: g("company"), phone: g("phone"), job_title: g("job_title"), investor_type: g("investor_type"), preferred_contact: g("preferred_contact") } });
    setMsg(res.ok ? "Profile saved." : res.error);
    if (res.ok) await refresh();
  }
  return (
    <form onSubmit={onSubmit} className={`${card} grid gap-4 sm:grid-cols-2`}>
      <h2 className="font-display text-2xl text-[color:var(--wt-gold)] sm:col-span-2">Your Profile</h2>
      <label className={label}>Full name<input name="name" required defaultValue={p.name} className={`${field} mt-1`} /></label>
      <label className={label}>Email (sign-in)<input value={p.email} disabled className={`${field} mt-1 opacity-60`} /></label>
      <label className={label}>Company / Fund<input name="company" defaultValue={p.company} className={`${field} mt-1`} /></label>
      <label className={label}>Title<input name="job_title" defaultValue={p.job_title} className={`${field} mt-1`} /></label>
      <label className={label}>Phone<input name="phone" type="tel" defaultValue={p.phone} className={`${field} mt-1`} /></label>
      <label className={label}>Investor type
        <select name="investor_type" defaultValue={p.investor_type} className={`${field} mt-1`}>
          <option value="">Select…</option><option>Individual / Angel</option><option>Family Office</option><option>Venture Fund</option><option>Strategic / Corporate</option><option>Other</option>
        </select>
      </label>
      <label className={label}>Preferred contact
        <select name="preferred_contact" defaultValue={p.preferred_contact} className={`${field} mt-1`}><option value="email">Email</option><option value="phone">Phone</option></select>
      </label>
      <div className="flex items-end gap-3 sm:col-span-2"><button className={btn}>Save profile</button>{msg && <span className="text-sm text-[#B8D4E8]">{msg}</span>}</div>
    </form>
  );
}

function Documents({ uploads }: { uploads: { id: string; title: string; note: string; file_name: string; size_bytes: number; created_at: string }[] }) {
  const upload = useServerFn(uploadMyDocument);
  const link = useServerFn(getMyUploadLink);
  const remove = useServerFn(deleteMyUpload);
  const refresh = useRefresh();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const file = f.get("file") as File | null;
    if (!file || !file.size) return setMsg("Choose a file.");
    if (file.size > 15 * 1024 * 1024) return setMsg("File must be 15 MB or smaller.");
    setBusy(true); setMsg(null);
    const res = await upload({ data: { title: String(f.get("title")), note: String(f.get("note") ?? ""), fileName: file.name, contentType: file.type, base64: await toBase64(file) } });
    setBusy(false);
    setMsg(res.ok ? "Uploaded. Our team has been notified in the admin page." : res.error);
    if (res.ok) { form.reset(); await refresh(); }
  }
  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className={`${card} grid gap-3 sm:grid-cols-2`}>
        <h2 className="font-serif text-2xl text-[#C9A96E] sm:col-span-2">Upload a Document</h2>
        <p className="text-xs text-[#B8D4E8] sm:col-span-2">Send signed agreements, accreditation letters, ID or other files to the Wellness Tech team. Up to 15 MB each — only you and our team can see them.</p>
        <input name="title" required placeholder="Title (e.g. Signed NDA)" className={field} />
        <input name="note" placeholder="Note for our team (optional)" className={field} />
        <input name="file" type="file" required className="text-sm text-[#B8D4E8]" />
        <button disabled={busy} className={btn}>{busy ? "Uploading…" : "Upload"}</button>
        {msg && <p className="text-sm text-[#B8D4E8] sm:col-span-2">{msg}</p>}
      </form>
      <ul className="space-y-2">
        {uploads.length === 0 && <li className="text-sm text-[#B8D4E8]">You haven't uploaded anything yet.</li>}
        {uploads.map((u) => (
          <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-[#FBF7EE] px-4 py-3 text-sm text-[#1F3A50]">
            <div><b>{u.title}</b><div className="text-xs">{u.file_name} · {fmtSize(u.size_bytes)} · {when(u.created_at)}</div>{u.note && <div className="text-xs italic">{u.note}</div>}</div>
            <div className="flex gap-2">
              <button onClick={async () => { const r = await link({ data: { id: u.id } }); if (r.ok) window.location.href = r.url; }} className="rounded-sm border border-[#1F3A50]/40 px-2 py-1 text-xs uppercase">Download</button>
              <button onClick={async () => { if (!confirm(`Delete "${u.title}"?`)) return; await remove({ data: { id: u.id } }); await refresh(); }} className="rounded-sm border border-[#1F3A50]/40 px-2 py-1 text-xs uppercase">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Inbox({ inbox, unread }: { inbox: { id: string; subject: string; message: string; direction: string; read_at: string | null; created_at: string }[]; unread: number }) {
  const send = useServerFn(sendInvestorMessage);
  const markRead = useServerFn(markInboxRead);
  const refresh = useRefresh();
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { if (unread) void markRead().then(() => setTimeout(refresh, 4000)); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const res = await send({ data: { subject: String(f.get("subject")), message: String(f.get("message")) } });
    setMsg(res.ok ? "Message sent." : res.error);
    if (res.ok) { window.__lovableEvents?.track?.("project.investor_message_sent", {}); form.reset(); await refresh(); }
  }
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <form onSubmit={onSubmit} className={`${card} space-y-3 self-start`}>
        <h2 className="font-serif text-2xl text-[#C9A96E]">New Message</h2>
        <input name="subject" required placeholder="Subject" className={field} />
        <textarea name="message" required rows={6} placeholder="Your message to the Wellness Tech team" className={field} />
        <button className={btn}>Send</button>
        {msg && <p className="text-sm text-[#B8D4E8]">{msg}</p>}
      </form>
      <div className="space-y-2">
        {inbox.length === 0 && <p className="text-sm text-[#B8D4E8]">No messages yet.</p>}
        {inbox.map((m) => {
          const fromTeam = m.direction === "to_investor";
          return (
            <div key={m.id} className={`rounded-md p-4 text-sm ${fromTeam ? "border-l-4 border-[#C9A96E] bg-[#FBF7EE] text-[#1F3A50]" : "bg-[#1F3A50] text-[#E8F1F8]"}`}>
              <div className="flex flex-wrap justify-between gap-2">
                <b>{m.subject}{fromTeam && !m.read_at && <span className="ml-2 rounded bg-[#C9A96E] px-1.5 text-[0.6rem] uppercase text-[#0F2A3D]">New</span>}</b>
                <span className="text-xs opacity-80">{fromTeam ? "From Wellness Tech" : "You sent"} · {when(m.created_at)}</span>
              </div>
              <p className="mt-2 whitespace-pre-wrap">{m.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const statusStyle: Record<string, string> = {
  pending: "bg-[#7BA8C9]/20 text-[#B8D4E8]", confirmed: "bg-[#C9A96E] text-[#0F2A3D]", declined: "bg-[#E8A8A8]/20 text-[#E8A8A8]", cancelled: "bg-[#FAFAFA]/10 text-[#B8D4E8]",
};
const formatLabel: Record<string, string> = { video: "Video call", phone: "Phone call", in_person: "In person" };

function Meetings({ meetings }: { meetings: { id: string; preferred_at: string; alternate_at: string | null; format: string; topic: string; status: string; admin_note: string }[] }) {
  const request = useServerFn(requestMeeting);
  const cancel = useServerFn(cancelMeeting);
  const refresh = useRefresh();
  const [msg, setMsg] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const toIso = (v: FormDataEntryValue | null) => (v ? new Date(String(v)).toISOString() : "");
    const res = await request({ data: { preferred_at: toIso(f.get("preferred_at")), alternate_at: toIso(f.get("alternate_at")), format: String(f.get("format")), topic: String(f.get("topic")) } });
    setMsg(res.ok ? "Request sent — we'll confirm shortly." : res.error);
    if (res.ok) { form.reset(); await refresh(); }
  }
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <form onSubmit={onSubmit} className={`${card} space-y-3 self-start`}>
        <h2 className="font-serif text-2xl text-[#C9A96E]">Request a Meeting</h2>
        <label className={label}>Preferred date & time<input name="preferred_at" type="datetime-local" required className={`${field} mt-1`} /></label>
        <label className={label}>Alternate (optional)<input name="alternate_at" type="datetime-local" className={`${field} mt-1`} /></label>
        <label className={label}>Format
          <select name="format" className={`${field} mt-1`}><option value="video">Video call</option><option value="phone">Phone call</option><option value="in_person">In person (Flagship)</option></select>
        </label>
        <textarea name="topic" required rows={4} placeholder="What would you like to discuss?" className={field} />
        <button className={btn}>Send request</button>
        {msg && <p className="text-sm text-[#B8D4E8]">{msg}</p>}
      </form>
      <div className="space-y-2">
        {meetings.length === 0 && <p className="text-sm text-[#B8D4E8]">No meeting requests yet.</p>}
        {meetings.map((m) => (
          <div key={m.id} className={`${card} text-sm text-[#E8F1F8]`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <b>{when(m.preferred_at)} · {formatLabel[m.format] ?? m.format}</b>
              <span className={`rounded px-2 py-0.5 text-[0.65rem] uppercase tracking-wider ${statusStyle[m.status] ?? ""}`}>{m.status}</span>
            </div>
            {m.alternate_at && <div className="text-xs text-[#B8D4E8]">Alternate: {when(m.alternate_at)}</div>}
            <p className="mt-2 whitespace-pre-wrap">{m.topic}</p>
            {m.admin_note && <p className="mt-2 border-l-2 border-[#C9A96E] pl-3 text-xs text-[#C9A96E]">Wellness Tech: {m.admin_note}</p>}
            {(m.status === "pending" || m.status === "confirmed") && (
              <button onClick={async () => { if (!confirm("Cancel this meeting request?")) return; await cancel({ data: { id: m.id } }); await refresh(); }} className="mt-3 rounded-sm border border-[#C9A96E]/40 px-2 py-1 text-xs uppercase text-[#C9A96E]">Cancel</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
