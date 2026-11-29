"use client";
import { useState } from "react";

const equipment = [
  {
    title: "Reformer Pilates",
    detail:
      "Three wood-framed reformer machines for guided strength, core stability, flexibility and postural work — suitable for beginners through advanced practice.",
  },
  {
    title: "iMoove® by Allcare",
    detail:
      "The iMoove® neuromuscular platform delivers patented 3D physiological movement for rehabilitation, balance and low-impact performance training.",
  },
  {
    title: "Free Weights & Functional Rig",
    detail:
      "Dumbbells, kettlebells, a squat rack with barbell and a cable rig with medicine balls for strength and functional training.",
  },
  {
    title: "Cardio Zone",
    detail:
      "Treadmills positioned along the floor-to-ceiling windows for low-impact conditioning with an open view.",
  },
];

const amenities = [
  "One open 1,100 sq ft movement floor",
  "Black shock-resistant foam floor for comfort, stability and protection",
  "Radiant gold accent lighting across the teal studio",
  "Small-group and one-on-one sessions",
  "Integrated rehab-to-performance programming",
  "Towel service from the on-floor supply closet",
  "Adjacent fitness laundry & towel care",
];

export function JoaFitnessInfo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4 overflow-hidden rounded-md border border-[#C9A96E]/50 bg-[#FBF7EE]">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <div>
          <div className="font-serif text-lg font-semibold text-[#5A4A2A]">Reformer Pilates & Movement Floor</div>
          <div className="text-[0.6rem] uppercase tracking-[0.16em] text-[#8B7340]">
            Reformer Pilates · iMoove® by Allcare · Strength · Cardio
          </div>
        </div>
        <span className="shrink-0 rounded-sm bg-[#C9A96E] px-3 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-[#0F2A3D]">
          {open ? "Close" : "Learn more"}
        </span>
      </button>
      {open && (
        <div className="space-y-4 border-t border-[#C9A96E]/30 px-4 py-4 text-sm text-[#5A4A2A]">
          <p>
            The JOA <strong>Fitness & Movement Floor</strong> brings everything together in one open space — reformer
            Pilates, the iMoove® neuromuscular platform, free weights and functional training, and a cardio zone — so
            members can move from rehabilitation to performance in a single session.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {equipment.map(({ title, detail }) => (
              <div key={title} className="rounded-sm border border-[#C9A96E]/30 bg-[#FAFAFA] p-3">
                <div className="font-semibold text-[#8B7340]">{title}</div>
                <div className="mt-1 text-xs leading-relaxed">{detail}</div>
              </div>
            ))}
          </div>
          <div className="rounded-sm border border-[#C9A96E]/30 bg-[#FAFAFA] p-3">
            <div className="font-semibold text-[#8B7340]">Key Amenities</div>
            <ul className="mt-1 space-y-1 text-xs">
              {amenities.map((a) => (
                <li key={a}><span className="mr-2 text-[#C9A96E]">◆</span>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
