import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { LocationTabs } from "@/components/LocationTabs";
import { AskDataBank } from "@/components/AskDataBank";
import { InvestorExtras } from "@/components/InvestorExtras";
import { InvestorDashboard } from "@/components/InvestorDashboard";
import { SiteShell, FacilityHero } from "@/components/SiteShell";
import { getDataBank, investorLogin, investorLogout } from "@/lib/investor.functions";
import { saveToken, INVESTOR_TOKEN } from "@/lib/wt-token";

export const Route = createFileRoute("/investors")({
  ssr: false,
  loader: () => getDataBank(),
  head: () => ({
    meta: [
      { title: "Investor Data Bank — Wellness Tech Holdings" },
      {
        name: "description",
        content:
          "Private investor portal for Wellness Tech Holdings. Sign in with your personal investor account to review the Data Bank.",
      },
      { property: "og:title", content: "Investor Data Bank — Wellness Tech Holdings" },
      {
        property: "og:description",
        content: "Private, password-protected investor portal for Wellness Tech Holdings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InvestorsPage,
});

function InvestorsPage() {
  const data = Route.useLoaderData();
  return (
    <SiteShell>
      <FacilityHero
        brand="Wellness Tech Holdings"
        title="Investor Dashboard"
        tagline="Confidential · Authorized Investors Only"
        subtitle="Data Room · Funding · Documents · Q&A"
        description="Sign in with your personal investor account to review the Investment Data Bank, track the raise, download documents, and manage your diligence workspace."
      >
        <LocationTabs variant="teal" />
      </FacilityHero>
      <main className="mx-auto max-w-5xl px-4 pb-24 sm:px-8">
        {data.unlocked ? <DataBank name={data.name} html={data.html} /> : <LoginForm />}
      </main>
    </SiteShell>
  );
}

function LoginForm() {
  const router = useRouter();
  const login = useServerFn(investorLogin);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const res = await login({
      data: { email: String(f.get("email")), password: String(f.get("password")) },
    });
    setBusy(false);
    window.__lovableEvents?.track?.("project.investor_sign_in_attempted", {
      result: res.ok ? "success" : res.reason,
    });
    if (res.ok) {
      saveToken(INVESTOR_TOKEN, res.token);
      window.__lovableEvents?.track?.("project.investor_data_bank_accessed", {});
      await router.invalidate();
    } else setError(res.error);
  }

  const input =
    "w-full rounded-sm border border-[color:var(--wt-gold)]/30 bg-[color:var(--wt-ink)] px-3 py-2.5 text-sm text-[color:var(--wt-white)] placeholder:text-[color:var(--wt-aurora)]/60 focus:border-[color:var(--wt-gold)] focus:outline-none";
  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-4 max-w-md space-y-4 rounded-md border-2 border-[color:var(--wt-gold)]/30 bg-[color:var(--wt-ocean)] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
    >
      <div className="text-center">
        <div className="text-[0.6rem] uppercase tracking-[0.3em] text-[color:var(--wt-gold)]">
          Secure Investor Sign-In
        </div>
        <p className="mt-2 text-xs text-[color:var(--wt-mist)]">
          Sign in with the email and personal password provided to you.
        </p>
      </div>
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        autoComplete="email"
        className={input}
      />
      <input
        name="password"
        type="password"
        required
        placeholder="Your password"
        autoComplete="current-password"
        className={input}
      />
      {error && <p className="text-sm text-[#E8A8A8]">{error}</p>}
      <button
        disabled={busy}
        className="w-full rounded-sm bg-gradient-to-r from-[color:var(--wt-gold)] to-[color:var(--wt-gold-deep)] py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--wt-ink)] disabled:opacity-60"
      >
        {busy ? "Verifying…" : "View Data Bank"}
      </button>
    </form>
  );
}

function DataBank({ name, html }: { name: string; html: string }) {
  const router = useRouter();
  const logout = useServerFn(investorLogout);
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[color:var(--wt-mist)]">
        <span>
          Signed in as <span className="text-[color:var(--wt-gold)]">{name}</span> · Confidential — do
          not distribute
        </span>
        <button
          type="button"
          onClick={async () => {
            await logout();
            saveToken(INVESTOR_TOKEN, undefined);
            window.__lovableEvents?.track?.("project.investor_signed_out", {});
            await router.invalidate();
          }}
          className="rounded-sm border border-[color:var(--wt-gold)]/40 px-3 py-1.5 uppercase tracking-[0.18em] text-[color:var(--wt-gold)] hover:bg-[color:var(--wt-gold)]/10"
        >
          Sign out
        </button>
      </div>
      <InvestorDashboard
        overview={
          <>
            <InvestorExtras />
            <AskDataBank />
            <article
              className="databank rounded-md border border-[color:var(--wt-gold)]/25 bg-[color:var(--wt-cream)] p-6 text-[#1F3A50] sm:p-10"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </>
        }
      />
    </div>
  );
}
