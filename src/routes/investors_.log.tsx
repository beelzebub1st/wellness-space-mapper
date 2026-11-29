import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AdminExtras } from "@/components/AdminExtras";
import { AdminDashboard } from "@/components/AdminDashboard";
import { SiteShell } from "@/components/SiteShell";
import { getAdminDashboard, getSiteVisitorLog, getAdminExtras, adminLogin, adminLogout, getInvestorLog, listInvestorAccounts, createInvestorAccount, setInvestorActive, resetInvestorPassword } from "@/lib/investor.functions";
import { saveToken, ADMIN_TOKEN } from "@/lib/wt-token";

export const Route = createFileRoute("/investors_/log")({
  ssr: false,
  loader: async () => ({ log: await getInvestorLog(), accounts: await listInvestorAccounts(), extras: await getAdminExtras(), visitors: await getSiteVisitorLog(), dash: await getAdminDashboard() }),
  head: () => ({
    meta: [
      { title: "Investor Sign-In Log — Wellness Tech" },
      { name: "description", content: "Private list of investors who signed in to the Wellness Tech Data Bank." },
      { property: "og:title", content: "Investor Sign-In Log — Wellness Tech" },
      { property: "og:description", content: "Private investor sign-in log." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LogPage,
});

function LogPage() {
  const data = Route.useLoaderData();
  return (
    <SiteShell>
      <div className="px-4 py-16 text-[color:var(--wt-white)] sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <div className="font-display text-sm uppercase tracking-[0.4em] text-[color:var(--wt-gold)]">
              Wellness Tech Holdings
            </div>
            <h1 className="mt-3 font-display text-4xl font-semibold">Investor Accounts & Sign-In Log</h1>
            <p className="mt-3 text-sm text-[color:var(--wt-mist)]">
              Admin dashboard for accounts, documents, funding, meetings, and visitor activity.
            </p>
          </div>
          <div className="mt-10">
            {data.log.unlocked ? (
              <>
                <Accounts rows={data.accounts.rows} />
                {data.extras.unlocked && (
                  <AdminExtras
                    docs={data.extras.docs}
                    funding={data.extras.funding}
                    messages={data.extras.messages}
                  />
                )}
                {data.dash.unlocked && (
                  <AdminDashboard
                    accounts={data.dash.accounts}
                    uploads={data.dash.uploads}
                    meetings={data.dash.meetings}
                  />
                )}
                <LogTable rows={data.log.rows} />
                <VisitorLog rows={data.visitors.rows} />
              </>
            ) : (
              <AdminLogin />
            )}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

function AdminLogin() {
  const router = useRouter();
  const login = useServerFn(adminLogin);
  const [error, setError] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await login({ data: { password: String(new FormData(e.currentTarget).get("password")) } });
    if (res.ok) { saveToken(ADMIN_TOKEN, res.token); await router.invalidate(); }
    else setError(res.error);
  }
  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-4 rounded-md border-2 border-[#C9A96E]/30 bg-[#0F2A3D] p-8">
      <input name="password" type="password" required placeholder="Admin password" className="w-full rounded-sm border border-[#C9A96E]/30 bg-[#0A1E2C] px-3 py-2.5 text-sm focus:border-[#C9A96E] focus:outline-none" />
      {error && <p className="text-sm text-[#E8A8A8]">{error}</p>}
      <button className="w-full rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89658] py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0F2A3D]">View Log</button>
    </form>
  );
}

function LogTable({ rows }: { rows: { id: string; name: string; email: string; signed_in_at: string }[] }) {
  const router = useRouter();
  const logout = useServerFn(adminLogout);
  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-xs text-[#B8D4E8]">
        <span>{rows.length} sign-in{rows.length === 1 ? "" : "s"}</span>
        <button onClick={async () => { await logout(); saveToken(ADMIN_TOKEN, undefined); await router.invalidate(); }} className="rounded-sm border border-[#C9A96E]/40 px-3 py-1.5 uppercase tracking-[0.18em] text-[#C9A96E]">Sign out</button>
      </div>
      <div className="overflow-x-auto rounded-md border border-[#C9A96E]/25 bg-[#FBF7EE] text-[#1F3A50]">
        <table className="w-full text-sm">
          <thead className="bg-[#0F2A3D] text-left text-[#FAF8F4]">
            <tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Signed in</th></tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3} className="p-6 text-center">No investor sign-ins yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-[#C9A96E]/25">
                <td className="p-3">{r.name}</td>
                <td className="p-3">{r.email}</td>
                <td className="p-3">{new Date(r.signed_in_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type Acct = { id: string; name: string; email: string; active: boolean; created_at: string; last_sign_in_at: string | null; activity: { portal: number; databank: number; questions: number; downloads: number; last: string | null } };

function Accounts({ rows }: { rows: Acct[] }) {
  const router = useRouter();
  const create = useServerFn(createInvestorAccount);
  const setActive = useServerFn(setInvestorActive);
  const reset = useServerFn(resetInvestorPassword);
  const [msg, setMsg] = useState<string | null>(null);
  const field = "w-full rounded-sm border border-[#C9A96E]/30 bg-[#0A1E2C] px-3 py-2 text-sm focus:border-[#C9A96E] focus:outline-none";
  async function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const res = await create({ data: { name: String(f.get("name")), email: String(f.get("email")), password: String(f.get("password")) } });
    setMsg(res.ok ? "Account created. Share the email and password with the investor." : res.error);
    if (res.ok) { window.__lovableEvents?.track?.("project.investor_account_created", {}); form.reset(); await router.invalidate(); }
  }
  async function onReset(id: string) {
    const pw = window.prompt("New password for this investor (at least 8 characters):");
    if (!pw) return;
    const res = await reset({ data: { id, password: pw } });
    if (res.ok) window.__lovableEvents?.track?.("project.investor_password_reset", {});
    setMsg(res.ok ? "Password updated." : res.error);
  }
  return (
    <section className="mb-12">
      <h2 className="mb-3 font-serif text-2xl text-[#C9A96E]">Investor Accounts</h2>
      <form onSubmit={onCreate} className="grid gap-3 rounded-md border border-[#C9A96E]/30 bg-[#0F2A3D] p-4 sm:grid-cols-4">
        <input name="name" required placeholder="Full name" className={field} />
        <input name="email" type="email" required placeholder="Email" className={field} />
        <input name="password" type="text" required minLength={8} placeholder="Password (8+ chars)" className={field} />
        <button className="rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89658] py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2A3D]">Add Investor</button>
      </form>
      {msg && <p className="mt-2 text-sm text-[#B8D4E8]">{msg}</p>}
      <div className="mt-4 overflow-x-auto rounded-md border border-[#C9A96E]/25 bg-[#FBF7EE] text-[#1F3A50]">
        <table className="w-full text-sm">
          <thead className="bg-[#0F2A3D] text-left text-[#FAF8F4]">
            <tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Status</th><th className="p-3">Last sign-in</th><th className="p-3">Activity</th><th className="p-3">Actions</th></tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={6} className="p-6 text-center">No investor accounts yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-[#C9A96E]/25">
                <td className="p-3">{r.name}</td>
                <td className="p-3">{r.email}</td>
                <td className="p-3 font-semibold">{r.active ? "Active" : "Revoked"}</td>
                <td className="p-3">{r.last_sign_in_at ? new Date(r.last_sign_in_at).toLocaleString() : "Never"}</td>
                <td className="p-3 text-xs leading-5">
                  <div>Portal opens: <b>{r.activity.portal}</b> · Data Bank views: <b>{r.activity.databank}</b></div>
                  <div>Questions: <b>{r.activity.questions}</b> · Downloads: <b>{r.activity.downloads}</b></div>
                  <div className="text-[#1F3A50]/70">Last active: {r.activity.last ? new Date(r.activity.last).toLocaleString() : "Never"}</div>
                </td>
                <td className="flex gap-2 p-3">
                  <button onClick={async () => { await setActive({ data: { id: r.id, active: !r.active } }); window.__lovableEvents?.track?.("project.investor_access_changed", { action: r.active ? "revoked" : "restored" }); await router.invalidate(); }} className="rounded-sm border border-[#1F3A50]/40 px-2 py-1 text-xs uppercase">{r.active ? "Revoke" : "Restore"}</button>
                  <button onClick={() => onReset(r.id)} className="rounded-sm border border-[#1F3A50]/40 px-2 py-1 text-xs uppercase">Reset password</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const eventLabel: Record<string, string> = { signed_in: "Signed in", signed_out: "Signed out", page_view: "Visited page" };
const pageLabel = (p: string) => ({ "/": "Main Facility", "/joa": "JOA", "/kian": "KIAN Privé", "/investors": "Investors", "/investors/log": "Investor Admin" } as Record<string, string>)[p] ?? p;

function VisitorLog({ rows }: { rows: { id: string; visitor_id: string; event: string; path: string; device: string; created_at: string }[] }) {
  return (
    <section className="mt-12">
      <h2 className="mb-1 font-serif text-2xl text-[#C9A96E]">Site Visitor Activity</h2>
      <p className="mb-3 text-xs text-[#B8D4E8]">Everyone shares one site login, so each sign-in gets its own visitor number (e.g. V-3FA21C) to tell visits apart.</p>
      <div className="max-h-[32rem] overflow-auto rounded-md border border-[#C9A96E]/25 bg-[#FBF7EE] text-[#1F3A50]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-[#0F2A3D] text-left text-[#FAF8F4]">
            <tr><th className="p-3">Time</th><th className="p-3">Visitor</th><th className="p-3">Activity</th><th className="p-3">Page</th><th className="p-3">Device</th></tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={5} className="p-6 text-center">No visitor activity yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-[#C9A96E]/25">
                <td className="p-3 whitespace-nowrap">{new Date(r.created_at).toLocaleString()}</td>
                <td className="p-3 font-mono text-xs">{r.visitor_id}</td>
                <td className="p-3 font-semibold">{eventLabel[r.event] ?? r.event}</td>
                <td className="p-3">{r.path ? pageLabel(r.path) : "—"}</td>
                <td className="p-3 text-xs">{r.device}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
