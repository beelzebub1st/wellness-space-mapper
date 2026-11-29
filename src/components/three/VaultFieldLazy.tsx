"use client";

import dynamic from "next/dynamic";

export const VaultFieldLazy = dynamic(
  () => import("@/components/three/VaultField").then((m) => m.VaultField),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-transparent" aria-hidden />,
  },
);
