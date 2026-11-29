"use client";

import dynamic from "next/dynamic";

export const AuroraFieldLazy = dynamic(
  () => import("@/components/three/AuroraField").then((m) => m.AuroraField),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-transparent" aria-hidden />,
  },
);
