"use client";

import { VaultFieldLazy } from "@/components/three/VaultFieldLazy";
import { InvestorLoginForm } from "@/components/investors/InvestorPortal";

const inside = [
  {
    title: "Confidential Data Bank",
    note: "Full diligence materials, facility economics, and market narrative — rendered for authorized review.",
  },
  {
    title: "Funding tracker",
    note: "Live raise progress, investor count, and capital milestones in one operating view.",
  },
  {
    title: "Ask the Data Bank",
    note: "Send diligence questions to the Wellness Tech team — answers appear in your session once reviewed.",
  },
  {
    title: "Meetings & inbox",
    note: "Request diligence calls, message the Wellness Tech team, and keep a private correspondence thread.",
  },
];

export function InvestorLoginGate() {
  return (
    <section className="login-gate login-gate--rich border-b border-[color:var(--brass)]/20">
      <div className="chord-wash absolute inset-0" />
          <VaultFieldLazy className="pointer-events-none absolute inset-0 z-0 opacity-45 mix-blend-screen max-md:opacity-28" />

      <div className="relative z-[1] mx-auto grid w-full max-w-[90rem] items-center gap-12 px-4 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
        <div className="login-gate__story max-w-xl">
          <div className="h-px w-14 bg-[color:var(--brass)]/80" aria-hidden />
          <h1
            className="type-display mt-6 text-[color:var(--stone)]"
            style={{ fontSize: "clamp(2.35rem, 5vw, 3.6rem)" }}
          >
            Investor Data Room
          </h1>
          <p className="type-lead mt-5 text-[color:var(--mist)]">
            A private diligence workspace for authorized investors — facility truth, capital progress, and direct
            access to the Wellness Tech team.
          </p>

          <ul className="mt-10 space-y-5">
            {inside.map((item) => (
              <li key={item.title} className="flex gap-3.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--brass)]" aria-hidden />
                <div>
                  <div className="text-sm font-semibold tracking-wide text-[color:var(--stone)]">{item.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-[color:var(--mist)]">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="type-meta mt-10 text-[color:var(--brass)]">
            Confidential · Invitation only · Session secured
          </p>
        </div>

        <div className="flex w-full justify-center lg:justify-end">
          <div className="w-full max-w-md">
            <InvestorLoginForm />
            <p className="mt-5 text-center text-xs leading-relaxed text-[color:var(--mist)]/80">
              Credentials are issued by Wellness Tech. Contact your relationship lead if you need access restored.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
