"use client";

import { DeviceDisclosure } from "@/components/facility/DeviceDisclosure";

const icoonePoints = [
  ["Roboderm® Microstimulation", "Patented handpieces deliver up to 21,600 targeted microstimulations per session, working deep into the connective tissue."],
  ["Laser Med Photoperfusion", "Combines mechanical stimulation with low-level laser therapy for enhanced tissue response and cellular regeneration."],
  ["Lymphatic & Detox", "Clinically supported treatment for lymphoedema, lymphatic drainage, oedema reduction and improved circulation."],
  ["Non-Invasive & Painless", "A gentle, drug-free treatment — comfortable for the patient with no downtime and visible results from early sessions."],
];

const imoovePoints = [
  ["3D Physiological Movement", "Patented Elispherical® motion engages the whole body in a 360° spiral — dynamic core work, stretching and balance in one session."],
  ["3D Postural Assessment", "Dynamic Biofeedback Control analyses stability, weight distribution and coordination in a one-minute posture screening."],
  ["Dual-Task Neuro-Motor Training", "Dynamic Live Control pairs balance and coordination exercises with cognitive stimulation for neurological rehab."],
  ["Progressive Rehabilitation", "Embedded 20–30 minute programs (Reed, Reboost, Sport, Fitness) with adjustable amplitude, speed and resistance."],
];

export function ExamInfo() {
  return (
    <DeviceDisclosure
      title="Icoone® Medical & iMoove® 300m"
      detail="Exam rooms · connective tissue · rehabilitation"
    >
      <div className="space-y-8">
        <div>
          <h4 className="font-display text-lg text-[color:var(--stone)]">
            Icoone® Laser Med
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--mist)]">
            Certified medical device for non-invasive treatment of connective tissue and the lymphatic system —
            microstimulation with low-level laser photoperfusion for drainage, oedema care, and tissue mobility.
          </p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {icoonePoints.map(([t, d]) => (
              <div key={t}>
                <dt className="text-sm font-medium text-[color:var(--stone)]">{t}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[color:var(--mist)]">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h4 className="font-display text-lg text-[color:var(--stone)]">iMoove® 300m by Allcare</h4>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--mist)]">
            Customizable rehabilitation platform for readaptation, postural assessment, neuro-motor training, and
            injury prevention.
          </p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {imoovePoints.map(([t, d]) => (
              <div key={t}>
                <dt className="text-sm font-medium text-[color:var(--stone)]">{t}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[color:var(--mist)]">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-wrap gap-5">
          <a
            href="https://icoone.com/en/products/icoon-lasermed/"
            target="_blank"
            rel="noreferrer"
            className="type-meta text-[color:var(--brass)] underline-offset-4 hover:underline"
          >
            icoone.com
          </a>
          <a
            href="https://www.allcare-in.com/imoove/imoove-300/"
            target="_blank"
            rel="noreferrer"
            className="type-meta text-[color:var(--brass)] underline-offset-4 hover:underline"
          >
            allcare-in.com
          </a>
        </div>
      </div>
    </DeviceDisclosure>
  );
}
