"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { VaultFieldLazy } from "@/components/three/VaultFieldLazy";
import { siteLogin } from "@/lib/actions/site-gate";

const field =
  "w-full rounded-sm border border-[color:var(--brass)]/30 bg-[color:var(--ink)] px-3 py-2.5 text-sm text-[color:var(--stone)] placeholder:text-[color:var(--mist)]/55 focus:border-[color:var(--brass)] focus:outline-none";
const btn =
  "w-full rounded-sm bg-[color:var(--brass)] px-4 py-2.5 text-[0.68rem] font-semibold tracking-[0.14em] text-[color:var(--ink)] uppercase disabled:opacity-60 hover:bg-[color:var(--brass-deep)]";

export function SiteLoginGate({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <div className="relative min-h-svh overflow-hidden bg-[color:var(--ink)] text-[color:var(--stone)]">
      <div className="chord-wash absolute inset-0" />
      <VaultFieldLazy className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-screen max-md:opacity-25" />

      <div className="relative z-[1] mx-auto flex min-h-svh w-full max-w-md flex-col justify-center px-4 py-16 sm:px-6">
        <BrandLogo variant="full" className="mx-auto mb-10 h-10 w-auto" />

        <form
          className="login-gate__panel space-y-5"
          action={(fd) => {
            start(async () => {
              setError(null);
              const res = await siteLogin(fd);
              if (!res.ok) {
                setError(res.error);
                return;
              }
              router.replace(nextPath || "/");
              router.refresh();
            });
          }}
        >
          <div className="text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-[color:var(--brass)]/70" aria-hidden />
            <div className="font-display text-2xl tracking-tight text-[color:var(--stone)] sm:text-[1.75rem]">
              Site access
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--mist)]">
              Sign in to browse Wellness Tech facilities. The Investor Data Room requires a second login.
            </p>
          </div>
          <div className="space-y-3">
            <label className="block">
              <span className="type-meta mb-1.5 block text-[color:var(--mist)]">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="username"
                placeholder="guest@wellnesstech.local"
                className={field}
              />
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
          <button className={btn} disabled={pending}>
            {pending ? "Verifying…" : "Enter site"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-relaxed text-[color:var(--mist)]/80">
          Confidential · Invitation only · Credentials issued by Wellness Tech
        </p>
      </div>
    </div>
  );
}
