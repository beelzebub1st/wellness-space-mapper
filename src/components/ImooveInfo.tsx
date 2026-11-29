"use client";

import { DeviceDisclosure } from "@/components/facility/DeviceDisclosure";

const rehab = [
  ["Rehabilitation", "Guided 3D physiological movement to restore function after injury or surgery."],
  ["Relieve Tension & Pain", "Gentle dynamic mobilization and stretching to ease muscular and joint discomfort."],
  ["Correct, Strengthen & Prevent", "Dynamic core work with progressive resistance to correct posture and prevent relapse."],
  ["Regain Mobility", "360° movement of hips, spine, shoulders and ankles to recover range of motion."],
];

const features = [
  "3D postural assessment in 1 minute (Dynamic Biofeedback Control)",
  "Dual-task neuro-motor exercises with cognitive stimulation (Dynamic Live Control)",
  "Weight-bearing & support analysis with coordination sensors",
  "Adjustable support bars, adjustable touchscreen, compact & easy access",
  "Certified medical device (CE · ISO)",
];

export function ImooveInfo() {
  return (
    <DeviceDisclosure
      title="Physical & Rehabilitation Therapy"
      detail="iMoove® by Allcare · therapy wing"
    >
      <p className="text-sm leading-relaxed text-[color:var(--mist)]">
        The iMoove 600m by Allcare is a customizable medical platform for health, prevention, and performance. Its
        patented 3D physiological motion engages the whole body in a 360° spiral — dynamic core strengthening,
        stretching, and balance in a single session.
      </p>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        {rehab.map(([t, d]) => (
          <div key={t}>
            <dt className="text-sm font-medium text-[color:var(--stone)]">{t}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[color:var(--mist)]">{d}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 space-y-2">
        {features.map((f) => (
          <li key={f} className="flex gap-3 text-sm text-[color:var(--mist)]">
            <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-[color:var(--brass)]" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <a
        href="https://www.allcare-in.com/imoove/imoove-600/"
        target="_blank"
        rel="noreferrer"
        className="type-meta mt-6 inline-block text-[color:var(--brass)] underline-offset-4 hover:underline"
      >
        allcare-in.com
      </a>
    </DeviceDisclosure>
  );
}
