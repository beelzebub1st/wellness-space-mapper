"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type ReactNode } from "react";
import {
  askDataBank,
  investorLogin,
  requestMeeting,
  sendInvestorMessage,
  updateInvestorProfile,
} from "@/lib/actions/investor";

const field =
  "portal-field w-full rounded-sm border border-[color:var(--brass)]/30 bg-[color:var(--ink)] px-3 py-2.5 text-sm text-[color:var(--stone)] placeholder:text-[color:var(--mist)]/55 focus:border-[color:var(--brass)] focus:outline-none";
const btn =
  "portal-btn rounded-sm bg-[color:var(--brass)] px-4 py-2.5 text-[0.68rem] font-semibold tracking-[0.14em] text-[color:var(--ink)] uppercase disabled:opacity-60 hover:bg-[color:var(--brass-deep)]";

function when(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

export function InvestorLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <form
      className="login-gate__panel space-y-5"
      action={(fd) => {
        start(async () => {
          setError(null);
          const res = await investorLogin(fd);
          if (!res.ok) setError(res.error);
          else {
            router.replace("/investors");
            router.refresh();
          }
        });
      }}
    >
      <div className="text-center">
        <div className="mx-auto mb-4 h-px w-12 bg-[color:var(--brass)]/70" aria-hidden />
        <div className="font-display text-2xl tracking-tight text-[color:var(--stone)] sm:text-[1.75rem]">
          Secure sign-in
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[color:var(--mist)]">
          Use the email and password provided by Wellness Tech.
        </p>
      </div>
      <div className="space-y-3">
        <label className="block">
          <span className="type-meta mb-1.5 block text-[color:var(--mist)]">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@firm.com" className={field} />
        </label>
        <label className="block">
          <span className="type-meta mb-1.5 block text-[color:var(--mist)]">Password</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className={field}
          />
        </label>
      </div>
      {error && <p className="text-sm text-[color:var(--signal)]">{error}</p>}
      <button className={`${btn} w-full`} disabled={pending}>
        {pending ? "Verifying…" : "View Data Room"}
      </button>
    </form>
  );
}

export type InvestorQuestion = {
  id: string;
  question: string;
  answer: string | null;
  status?: string | null;
  created_at: string;
  answered_at?: string | null;
};

export function InvestorShell({
  name,
  overview,
  profile,
  inbox,
  meetings,
}: {
  name: string;
  overview: ReactNode;
  profile: {
    name: string;
    email: string;
    company: string;
    phone: string;
    job_title: string;
    investor_type: string;
    preferred_contact: string;
  };
  inbox: { id: string; subject: string; message: string; direction: string; read_at: string | null; created_at: string }[];
  meetings: {
    id: string;
    preferred_at: string;
    alternate_at: string | null;
    format: string;
    topic: string;
    status: string;
    admin_note: string;
  }[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"overview" | "profile" | "inbox" | "meetings">("overview");
  const [msg, setMsg] = useState<string | null>(null);

  const tabs = [
    { id: "overview" as const, label: "Overview" },
    { id: "profile" as const, label: "Profile" },
    { id: "inbox" as const, label: "Inbox", count: inbox.length },
    { id: "meetings" as const, label: "Meetings", count: meetings.length },
  ];

  return (
    <div className="portal">
      <header className="portal__bar">
        <div>
          <p className="type-meta text-[color:var(--brass)]">Confidential session</p>
          <p className="mt-1 text-sm text-[color:var(--stone)]">
            Signed in as <span className="font-medium">{name}</span>
          </p>
        </div>
        <a
          href="/investors/databank.pdf"
          className="rounded-sm border border-[color:var(--brass)]/40 px-3 py-2 text-[0.65rem] font-semibold tracking-[0.14em] text-[color:var(--brass)] uppercase hover:border-[color:var(--brass)] hover:text-[color:var(--stone)]"
        >
          Download PDF
        </a>
      </header>

      <nav className="portal__tabs" aria-label="Investor dashboard">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={tab === t.id ? "portal__tab is-active" : "portal__tab"}
          >
            {t.label}
            {"count" in t && typeof t.count === "number" && t.count > 0 ? (
              <span className="portal__tab-count">{t.count}</span>
            ) : null}
          </button>
        ))}
      </nav>

      <div className="portal__body">
        {tab === "overview" && overview}

        {tab === "profile" && (
          <form
            className="portal-panel grid gap-4 sm:grid-cols-2"
            action={async (fd) => {
              const res = await updateInvestorProfile(fd);
              setMsg(res.ok ? "Profile saved." : res.error);
              router.refresh();
            }}
          >
            <h2 className="portal-heading sm:col-span-2">Your profile</h2>
            <label className="portal-label">
              Full name
              <input name="name" required defaultValue={profile.name} className={`${field} mt-1.5`} />
            </label>
            <label className="portal-label">
              Email
              <input value={profile.email} disabled className={`${field} mt-1.5 opacity-55`} />
            </label>
            <label className="portal-label">
              Company
              <input name="company" defaultValue={profile.company} className={`${field} mt-1.5`} />
            </label>
            <label className="portal-label">
              Title
              <input name="job_title" defaultValue={profile.job_title} className={`${field} mt-1.5`} />
            </label>
            <label className="portal-label">
              Phone
              <input name="phone" defaultValue={profile.phone} className={`${field} mt-1.5`} />
            </label>
            <label className="portal-label">
              Investor type
              <select name="investor_type" defaultValue={profile.investor_type} className={`${field} mt-1.5`}>
                <option value="">Select…</option>
                <option>Individual / Angel</option>
                <option>Family Office</option>
                <option>Venture Fund</option>
                <option>Strategic / Corporate</option>
                <option>Other</option>
              </select>
            </label>
            <label className="portal-label">
              Preferred contact
              <select name="preferred_contact" defaultValue={profile.preferred_contact} className={`${field} mt-1.5`}>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
              </select>
            </label>
            <div className="flex items-center gap-3 sm:col-span-2">
              <button className={btn}>Save profile</button>
              {msg && <span className="text-sm text-[color:var(--mist)]">{msg}</span>}
            </div>
          </form>
        )}

        {tab === "inbox" && (
          <div className="space-y-5">
            <form
              className="portal-panel space-y-3"
              action={async (fd) => {
                await sendInvestorMessage(fd);
                router.refresh();
              }}
            >
              <h2 className="portal-heading">Contact Wellness Tech</h2>
              <input name="subject" required placeholder="Subject" className={field} />
              <textarea name="message" required rows={4} placeholder="Message" className={field} />
              <button className={btn}>Send message</button>
            </form>
            {inbox.length === 0 ? (
              <p className="portal-empty">No messages yet. Send a note above to start the thread.</p>
            ) : (
              inbox.map((m) => (
                <article key={m.id} className="portal-readout">
                  <div className="type-meta text-[color:var(--brass-deep)]">
                    {m.direction === "to_investor" ? "From Wellness Tech" : "To Wellness Tech"} ·{" "}
                    {when(m.created_at)}
                  </div>
                  <h3 className="mt-2 font-display text-lg text-[color:var(--ocean)]">{m.subject}</h3>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[color:var(--ocean)]">{m.message}</p>
                </article>
              ))
            )}
          </div>
        )}

        {tab === "meetings" && (
          <div className="space-y-5">
            <form
              className="portal-panel grid gap-3 sm:grid-cols-2"
              action={async (fd) => {
                await requestMeeting(fd);
                router.refresh();
              }}
            >
              <h2 className="portal-heading sm:col-span-2">Request a meeting</h2>
              <label className="portal-label">
                Preferred time
                <input name="preferred_at" type="datetime-local" required className={`${field} mt-1.5`} />
              </label>
              <label className="portal-label">
                Alternate
                <input name="alternate_at" type="datetime-local" className={`${field} mt-1.5`} />
              </label>
              <label className="portal-label">
                Format
                <select name="format" className={`${field} mt-1.5`}>
                  <option value="video">Video</option>
                  <option value="phone">Phone</option>
                  <option value="in_person">In person</option>
                </select>
              </label>
              <label className="portal-label sm:col-span-2">
                Topic
                <textarea name="topic" required rows={3} className={`${field} mt-1.5`} />
              </label>
              <button className={btn}>Submit request</button>
            </form>
            {meetings.length === 0 ? (
              <p className="portal-empty">No meeting requests yet.</p>
            ) : (
              meetings.map((m) => (
                <article key={m.id} className="portal-readout">
                  <div className="type-meta text-[color:var(--brass-deep)]">
                    {m.status} · {m.format} · {when(m.preferred_at)}
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[color:var(--ocean)]">{m.topic}</p>
                  {m.admin_note && (
                    <p className="mt-3 border-t border-[color:var(--brass)]/25 pt-3 text-sm text-[color:var(--ocean)]">
                      Wellness Tech: {m.admin_note}
                    </p>
                  )}
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function AskPanel({ questions }: { questions: InvestorQuestion[] }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const pendingCount = questions.filter((q) => !(q.answer && q.answer.trim()) && q.status !== "answered").length;

  return (
    <section id="ask-data-bank" className="portal-panel scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="portal-heading">Ask the Data Room</h2>
          <p className="mt-1 max-w-2xl text-sm text-[color:var(--mist)]">
            Questions go to the Wellness Tech team. Answers appear here once an admin replies.
          </p>
        </div>
        {pendingCount > 0 ? (
          <span className="type-meta text-[color:var(--brass)]">{pendingCount} awaiting reply</span>
        ) : null}
      </div>
      <form
        className="mt-4 flex flex-col gap-3 sm:flex-row"
        action={(fd) => {
          start(async () => {
            setError(null);
            const res = await askDataBank(fd);
            if (!res.ok) setError(res.error);
            else router.refresh();
          });
        }}
      >
        <input name="question" required placeholder="Ask about funding, projections…" className={`${field} flex-1`} />
        <button className={btn} disabled={pending}>
          {pending ? "Sending…" : "Ask"}
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-[color:var(--signal)]">{error}</p>}

      <div className="mt-6 space-y-3">
        {questions.length === 0 ? (
          <p className="portal-empty">No questions yet. Ask anything about the raise or facilities.</p>
        ) : (
          [...questions].reverse().map((r) => {
            const answered = Boolean(r.answer && r.answer.trim()) || r.status === "answered";
            return (
              <article
                key={r.id}
                className={
                  answered
                    ? "rounded-sm border border-[color:var(--brass)]/28 bg-[color:var(--ink)]/55 p-4"
                    : "rounded-sm border border-dashed border-[color:var(--brass)]/30 bg-[color:var(--ink)]/25 p-4"
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[color:var(--stone)]">{r.question}</p>
                  <span className={`type-meta ${answered ? "text-[color:var(--brass)]" : "text-[color:var(--mist)]"}`}>
                    {answered ? "Answered" : "Pending"} · {when(r.created_at)}
                  </span>
                </div>
                {answered ? (
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[color:var(--mist)]">{r.answer}</p>
                ) : (
                  <p className="mt-3 text-sm text-[color:var(--mist)]/80">
                    Awaiting a reply from Wellness Tech.
                  </p>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

export function DocumentsPanel({
  docs,
}: {
  docs: { id: string; title: string; description: string; file_name: string; size_bytes: number; created_at: string }[];
}) {
  return (
    <section className="portal-panel">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="portal-heading">Shared documents</h2>
          <p className="mt-1 text-sm text-[color:var(--mist)]">
            Diligence files released by Wellness Tech. The full Data Room brief is always available as PDF.
          </p>
        </div>
        <a href="/investors/databank.pdf" className={`${btn} inline-flex`}>
          Download Data Room PDF
        </a>
      </div>
      <ul className="mt-5 divide-y divide-[color:var(--brass)]/15 border-t border-[color:var(--brass)]/15">
        <li className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div>
            <p className="text-sm font-medium text-[color:var(--stone)]">Investment Data Room</p>
            <p className="mt-0.5 text-xs text-[color:var(--mist)]">Complete confidential brief · PDF</p>
          </div>
          <a
            href="/investors/databank.pdf"
            className="text-[0.65rem] font-semibold tracking-[0.14em] text-[color:var(--brass)] uppercase underline-offset-4 hover:underline"
          >
            Download
          </a>
        </li>
        {docs.map((d) => (
          <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            <div>
              <p className="text-sm font-medium text-[color:var(--stone)]">{d.title}</p>
              <p className="mt-0.5 text-xs text-[color:var(--mist)]">
                {d.description || d.file_name}
                {d.size_bytes ? ` · ${(d.size_bytes / 1024).toFixed(0)} KB` : ""}
              </p>
            </div>
            <span className="type-meta text-[color:var(--mist)]">{when(d.created_at).slice(0, 10)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FundingCard({
  funding,
}: {
  funding: { goal: number; raised: number; investor_count: number };
}) {
  const pct = Math.min(100, Math.round((Number(funding.raised) / Number(funding.goal || 1)) * 100));
  return (
    <section className="portal-panel">
      <h2 className="portal-heading">Funding progress</h2>
      <p className="mt-1 text-sm text-[color:var(--mist)]">
        ${Number(funding.raised).toLocaleString()} raised of ${Number(funding.goal).toLocaleString()} ·{" "}
        {funding.investor_count} investors · {pct}%
      </p>
      <div className="mt-5 h-1.5 overflow-hidden bg-[color:var(--ink)]">
        <div className="h-full bg-[color:var(--brass)] transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </section>
  );
}
