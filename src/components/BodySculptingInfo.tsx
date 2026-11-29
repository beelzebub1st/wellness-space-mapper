"use client";

import { DeviceDisclosure } from "@/components/facility/DeviceDisclosure";

const bodySculptingPoints: [string, string][] = [
  ["Roboderm® Microstimulation", "Patented multi-action handpieces deliver up to 21,600 microstimulations per session, working deep into the connective tissue to remodel the silhouette."],
  ["Laser Lipolysis", "Low-level laser reaches the nucleus of the fat cell, promoting lipolysis — a targeted reduction in volume and circumferences on the abdomen, hips, thighs and buttocks."],
  ["LED Photoporation", "LED light acts on the outer membrane of fat cells, promoting the transient opening of pores and the release of fat content for smoother, firmer contours."],
  ["Lymphatic Drainage & Detox", "Microstimulation boosts microcirculation and drainage, improving tissue metabolism and reducing fluid retention."],
  ["Non-Invasive Alternative", "A comfortable, surgery-free alternative to liposuction — usable alone or combined with other techniques for a synergistic effect."],
  ["Results from Early Sessions", "Effectiveness supported by scientific studies, with specific programmes delivering visible, lasting results when paired with a healthy lifestyle."],
];

export function BodySculptingInfo() {
  return (
    <DeviceDisclosure
      title="Body Sculpting · Icoone® Laser Med"
      detail="Executive suite · reshaping · aesthetics"
    >
      <p className="text-sm leading-relaxed text-[color:var(--mist)]">
        Non-invasive silhouette work for abdomen, hips, thighs, and buttocks — mechanical microstimulation combined
        with Laser and LED for targeted contouring, tone, and microcirculation.
      </p>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        {bodySculptingPoints.map(([t, d]) => (
          <div key={t}>
            <dt className="text-sm font-medium text-[color:var(--stone)]">{t}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[color:var(--mist)]">{d}</dd>
          </div>
        ))}
      </dl>
      <a
        href="https://icoone.com/en/treatments-aesthetic-body/reshaping/"
        target="_blank"
        rel="noreferrer"
        className="type-meta mt-6 inline-block text-[color:var(--brass)] underline-offset-4 hover:underline"
      >
        icoone.com
      </a>
    </DeviceDisclosure>
  );
}
