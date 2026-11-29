"use client";

import { useState, type ReactNode } from "react";

export function DeviceDisclosure({
  title,
  detail,
  children,
}: {
  title: string;
  detail: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="device-disclosure">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="device-disclosure__trigger"
      >
        <span>
          <span className="device-disclosure__title">{title}</span>
          <span className="device-disclosure__detail">{detail}</span>
        </span>
        <span className="device-disclosure__action">{open ? "Close" : "Details"}</span>
      </button>
      {open && <div className="device-disclosure__body">{children}</div>}
    </div>
  );
}
