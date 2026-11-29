"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  adminLogin,
  adminLogout,
  answerInvestorQuestion,
  createInvestorAccount,
  sendMessageToInvestor,
  setInvestorActive,
  updateFunding,
  updateMeetingStatus,
} from "@/lib/actions/investor";

const field =
  "w-full rounded-sm border border-[color:var(--brass)]/35 bg-[color:var(--ink)] px-3 py-2 text-sm text-[color:var(--stone)] focus:border-[color:var(--brass)] focus:outline-none";
const btn =
  "rounded-sm bg-[color:var(--brass)] px-4 py-2 text-[0.65rem] font-semibold tracking-[0.16em] text-[color:var(--ink)] uppercase hover:bg-[color:var(--brass-deep)]";

function when(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

type Bundle = {
  accounts: {
    id: string;
    name: string;
    email: string;
    active: boolean;
    last_sign_in_at: string | null;
    company: string;
    activity: {
      portal: number;
      databank: number;
      questions: number;
      downloads: number;
      logins: number;
      last: string | null;
    };
  }[];
  log: { id: string; name: string; email: string; signed_in_at: string }[];
  visitors: { id: string; visitor_id: string; path: string; device: string; created_at: string }[];
  funding: { goal: number; raised: number; investor_count: number };
  messages: { id: string; name: string; email: string; subject: string; message: string; created_at: string }[];
  meetings: {
    id: string;
    account_id: string;
    preferred_at: string;
    format: string;
    topic: string;
    status: string;
    admin_note: string;
  }[];
  questions: {
    id: string;
    account_id: string;
    question: string;
    answer: string | null;
    status: string;
    created_at: string;
    answered_at: string | null;
  }[];
  activity: {
    id: string;
    account_id: string;
    action: string;
    detail: string;
    created_at: string;
  }[];
};

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <form
      className="mx-auto max-w-sm space-y-4 rounded-sm border border-[color:var(--brass)]/35 bg-[color:var(--ocean)] p-8"
      action={(fd) => {
        start(async () => {
          const res = await adminLogin(fd);
          if (!res.ok) setError(res.error);
          else router.refresh();
        });
      }}
    >
      <input name="password" type="password" required placeholder="Admin password" className={field} />
      {error && <p className="text-sm text-[color:var(--signal)]">{error}</p>}
      <button className={`${btn} w-full`} disabled={pending}>
        {pending ? "Checking…" : "View log"}
      </button>
    </form>
  );
}

export function AdminDashboard({ data }: { data: Bundle }) {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const who = (id: string) => data.accounts.find((a) => a.id === id)?.name ?? "Unknown";
  const pendingQs = data.questions.filter((q) => q.status === "pending" || !q.answer?.trim());
  const answeredQs = data.questions.filter((q) => q.status === "answered" || Boolean(q.answer?.trim()));

  return (
    <div className="space-y-12">
      <div className="flex justify-end">
        <button
          type="button"
          className="rounded-sm border border-[color:var(--brass)]/40 px-3 py-1.5 text-[0.65rem] tracking-[0.16em] text-[color:var(--brass)] uppercase"
          onClick={async () => {
            await adminLogout();
            router.refresh();
          }}
        >
          Sign out
        </button>
      </div>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">
          Data Bank questions
          {pendingQs.length > 0 ? (
            <span className="ml-3 text-base text-[color:var(--brass)]">{pendingQs.length} pending</span>
          ) : null}
        </h2>
        <div className="mt-4 space-y-4">
          {pendingQs.length === 0 && (
            <p className="text-sm text-[color:var(--mist)]">No pending questions.</p>
          )}
          {pendingQs.map((q) => (
            <form
              key={q.id}
              className="space-y-3 rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--ocean)] p-4"
              action={async (fd) => {
                const res = await answerInvestorQuestion(fd);
                setMsg(res.ok ? "Answer sent to investor." : res.error ?? "Failed");
                router.refresh();
              }}
            >
              <input type="hidden" name="id" value={q.id} />
              <div className="text-xs tracking-[0.14em] text-[color:var(--mist)] uppercase">
                {who(q.account_id)} · {when(q.created_at)}
              </div>
              <p className="text-sm text-[color:var(--stone)]">{q.question}</p>
              <textarea name="answer" required rows={4} placeholder="Write the diligence answer…" className={field} />
              <button className={btn}>Send answer</button>
            </form>
          ))}
          {answeredQs.slice(0, 8).map((q) => (
            <article key={q.id} className="rounded-sm border border-[color:var(--brass)]/15 bg-[color:var(--ink)]/30 p-4">
              <div className="text-xs tracking-[0.14em] text-[color:var(--mist)] uppercase">
                Answered · {who(q.account_id)} · {when(q.answered_at ?? q.created_at)}
              </div>
              <p className="mt-2 text-sm font-medium text-[color:var(--stone)]">{q.question}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-[color:var(--mist)]">{q.answer}</p>
            </article>
          ))}
        </div>
        {msg && <p className="mt-3 text-sm text-[color:var(--mist)]">{msg}</p>}
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Investor accounts</h2>
        <form
          className="mt-4 grid gap-3 rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--ocean)] p-4 sm:grid-cols-4"
          action={async (fd) => {
            const res = await createInvestorAccount(fd);
            setMsg(res.ok ? "Account created." : res.error);
            router.refresh();
          }}
        >
          <input name="name" required placeholder="Full name" className={field} />
          <input name="email" type="email" required placeholder="Email" className={field} />
          <input name="password" required minLength={8} placeholder="Password (8+)" className={field} />
          <button className={btn}>Create</button>
        </form>
        <div className="mt-4 overflow-x-auto rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--paper)] text-[color:var(--ocean)]">
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--ocean)] text-left text-[color:var(--stone)]">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
                <th className="p-3">Logins</th>
                <th className="p-3">Views</th>
                <th className="p-3">Q&A</th>
                <th className="p-3">Downloads</th>
                <th className="p-3">Last</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.accounts.map((a) => (
                <tr key={a.id} className="border-t border-[color:var(--brass)]/20">
                  <td className="p-3">{a.name}</td>
                  <td className="p-3">{a.email}</td>
                  <td className="p-3">{a.active ? "Active" : "Revoked"}</td>
                  <td className="p-3">{a.activity.logins}</td>
                  <td className="p-3">{a.activity.databank}</td>
                  <td className="p-3">{a.activity.questions}</td>
                  <td className="p-3">{a.activity.downloads}</td>
                  <td className="p-3">
                    {a.activity.last
                      ? when(a.activity.last)
                      : a.last_sign_in_at
                        ? when(a.last_sign_in_at)
                        : "—"}
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      className="text-xs tracking-[0.12em] text-[color:var(--brass-deep)] uppercase underline"
                      onClick={async () => {
                        await setInvestorActive(a.id, !a.active);
                        router.refresh();
                      }}
                    >
                      {a.active ? "Revoke" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Activity feed</h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--paper)] text-[color:var(--ocean)]">
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--ocean)] text-left text-[color:var(--stone)]">
              <tr>
                <th className="p-3">Investor</th>
                <th className="p-3">Action</th>
                <th className="p-3">Detail</th>
                <th className="p-3">When</th>
              </tr>
            </thead>
            <tbody>
              {data.activity.slice(0, 200).map((r) => (
                <tr key={r.id} className="border-t border-[color:var(--brass)]/20">
                  <td className="p-3">{who(r.account_id)}</td>
                  <td className="p-3">{r.action}</td>
                  <td className="p-3">{r.detail || "—"}</td>
                  <td className="p-3">{when(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Funding</h2>
        <form
          className="mt-4 grid gap-3 rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--ocean)] p-4 sm:grid-cols-4"
          action={async (fd) => {
            await updateFunding(fd);
            router.refresh();
          }}
        >
          <input name="goal" type="number" defaultValue={data.funding.goal} className={field} />
          <input name="raised" type="number" defaultValue={data.funding.raised} className={field} />
          <input
            name="investor_count"
            type="number"
            defaultValue={data.funding.investor_count}
            className={field}
          />
          <button className={btn}>Update</button>
        </form>
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Meetings</h2>
        <div className="mt-4 space-y-3">
          {data.meetings.map((m) => (
            <form
              key={m.id}
              className="grid gap-3 rounded-sm bg-[color:var(--paper)] p-4 text-sm text-[color:var(--ocean)] sm:grid-cols-[1.5fr_1fr]"
              action={async (fd) => {
                await updateMeetingStatus(fd);
                router.refresh();
              }}
            >
              <input type="hidden" name="id" value={m.id} />
              <div>
                <b>{who(m.account_id)}</b> · {m.format} · {m.status}
                <div className="text-xs">{when(m.preferred_at)}</div>
                <p className="mt-1 whitespace-pre-wrap">{m.topic}</p>
              </div>
              <div className="space-y-2">
                <select name="status" defaultValue={m.status} className="w-full rounded-sm border px-2 py-1.5">
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="declined">Declined</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <input
                  name="admin_note"
                  defaultValue={m.admin_note}
                  placeholder="Note to investor"
                  className="w-full rounded-sm border px-2 py-1.5"
                />
                <button className={btn}>Update</button>
              </div>
            </form>
          ))}
          {data.meetings.length === 0 && <p className="text-sm text-[color:var(--mist)]">No meetings yet.</p>}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Messages</h2>
        <form
          className="mt-4 grid gap-3 rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--ocean)] p-4 sm:grid-cols-2"
          action={async (fd) => {
            await sendMessageToInvestor(fd);
            router.refresh();
          }}
        >
          <select name="accountId" required className={field}>
            <option value="">Choose investor…</option>
            {data.accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} — {a.email}
              </option>
            ))}
          </select>
          <input name="subject" required placeholder="Subject" className={field} />
          <textarea name="message" required rows={4} className={`${field} sm:col-span-2`} />
          <button className={btn}>Send to investor</button>
        </form>
        <div className="mt-4 space-y-3">
          {data.messages.length === 0 ? (
            <p className="text-sm text-[color:var(--mist)]">No messages yet.</p>
          ) : (
            data.messages.slice(0, 40).map((m) => (
              <article key={m.id} className="rounded-sm border border-[color:var(--brass)]/20 bg-[color:var(--paper)] p-4 text-[color:var(--ocean)]">
                <div className="text-xs tracking-[0.14em] text-[color:var(--brass-deep)] uppercase">
                  {m.name} · {m.email} · {when(m.created_at)}
                </div>
                <h3 className="mt-2 font-display text-lg">{m.subject}</h3>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{m.message}</p>
              </article>
            ))
          )}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Sign-in log</h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--paper)] text-[color:var(--ocean)]">
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--ocean)] text-left text-[color:var(--stone)]">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Signed in</th>
              </tr>
            </thead>
            <tbody>
              {data.log.map((r) => (
                <tr key={r.id} className="border-t border-[color:var(--brass)]/20">
                  <td className="p-3">{r.name}</td>
                  <td className="p-3">{r.email}</td>
                  <td className="p-3">{when(r.signed_in_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl text-[color:var(--stone)]">Visitor log</h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--paper)] text-[color:var(--ocean)]">
          <table className="w-full text-sm">
            <thead className="bg-[color:var(--ocean)] text-left text-[color:var(--stone)]">
              <tr>
                <th className="p-3">Visitor</th>
                <th className="p-3">Path</th>
                <th className="p-3">Device</th>
                <th className="p-3">When</th>
              </tr>
            </thead>
            <tbody>
              {data.visitors.slice(0, 100).map((r) => (
                <tr key={r.id} className="border-t border-[color:var(--brass)]/20">
                  <td className="p-3">{r.visitor_id}</td>
                  <td className="p-3">{r.path}</td>
                  <td className="p-3">{r.device}</td>
                  <td className="p-3">{when(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
