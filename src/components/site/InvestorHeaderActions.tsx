"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { investorLogout } from "@/lib/actions/investor";

export function InvestorHeaderActions({ name }: { name: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <span className="hidden max-w-[9rem] truncate text-[0.65rem] tracking-[0.12em] text-[color:var(--mist)] uppercase lg:inline">
        {name}
      </span>
      <a
        href="#ask-data-bank"
        className="hidden rounded-sm px-2.5 py-1.5 text-[0.62rem] font-semibold tracking-[0.14em] text-[color:var(--mist)] uppercase transition-colors hover:text-[color:var(--stone)] xl:inline"
      >
        Ask
      </a>
      <a
        href="#investment-data-bank"
        className="hidden rounded-sm px-2.5 py-1.5 text-[0.62rem] font-semibold tracking-[0.14em] text-[color:var(--mist)] uppercase transition-colors hover:text-[color:var(--stone)] xl:inline"
      >
        Data Bank
      </a>
      <a
        href="/investors/databank.pdf"
        className="rounded-sm border border-[color:var(--brass)]/40 px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.14em] text-[color:var(--brass)] uppercase hover:border-[color:var(--brass)] hover:text-[color:var(--stone)]"
      >
        PDF
      </a>
      <button
        type="button"
        disabled={pending}
        className="rounded-sm border border-[color:var(--brass)]/40 px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.14em] text-[color:var(--brass)] uppercase hover:border-[color:var(--brass)] hover:text-[color:var(--stone)] disabled:opacity-60"
        onClick={() => {
          start(async () => {
            await investorLogout();
            router.replace("/login");
            router.refresh();
          });
        }}
      >
        {pending ? "…" : "Sign out"}
      </button>
    </div>
  );
}
