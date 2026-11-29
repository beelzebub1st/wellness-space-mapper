"use client";

import dynamic from "next/dynamic";

export const WingFieldLazy = dynamic(
  () => import("@/components/three/WingField").then((m) => m.WingField),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-transparent" aria-hidden />,
  },
);
