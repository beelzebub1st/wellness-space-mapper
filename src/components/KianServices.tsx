"use client";

const clinic = [
  {
    name: "Icoone® Lymphatic Drainage (Icoone Laser Med)",
    note: "Physician-guided Roboderm® microstimulation for detox, circulation, recovery, puffiness and contour — 40, 50 and 80-minute programs.",
  },
  {
    name: "Recovery Packages",
    note: "Essential and Advanced plans combining Icoone®, Holistic Salt Therapy, PEMF Therapy Bed, Red Light Therapy, Ionic Foot Bath and InBody Scan.",
  },
  {
    name: "Compound Wellness & GLP Therapy",
    note: "Physician-led protocols for longevity & repair, metabolic & body composition, recovery & performance, aesthetics & skin, immune & hormonal, and sexual wellness.",
  },
  {
    name: "Aesthetics & Skin",
    note: "Luxury facials, microneedling with exosomes, facial aesthetics, and exosome scalp & hair restoration.",
  },
  {
    name: "IV Therapy & Injections",
    note: "IV drips, add-ons and wellness injections.",
  },
  {
    name: "Lab Panels",
    note: "Essential Wellness, Metabolic Health, Hormone Balance, Longevity and Executive Brain & Longevity, plus brain, weight, hormone and cardiovascular add-ons.",
  },
  {
    name: "Take-Home Care",
    note: "Post-procedure serums, barrier-repair creams, exosome recovery sprays, mineral SPF, masks, supplements, and scalp, hair & nail care.",
  },
  {
    name: "Gym Alliance Membership Perks",
    note: "KIAN Privé is attached to a full-service gym with over 300 members. Through this alliance, KIAN members have access to the gym, sauna and cold plunge.",
  },
];

const concierge = [
  {
    name: "Physician & Nursing Care",
    note: "In-person and telemedicine physician visits, physician review, nurse visits and GLP optimization.",
  },
  {
    name: "Nutrition & Body Composition",
    note: "Certified nutritionist, InBody Scan and Power Plate.",
  },
  {
    name: "Holistic Salt Therapy & MindTap",
    note: "Halotherapy and MindTap coaching sessions.",
  },
  {
    name: "Herbal & Chinese Medicine",
    note: "Holistic remedies to support detoxification and the body's natural functions.",
  },
  {
    name: "In-Home & On-Location Care",
    note: "Every service except Icoone® can be brought to you — at home, the attached fitness center, or a wellness tenant's suite.",
  },
  {
    name: "Concierge Booking",
    note: "Book online or ask concierge to reserve your visit — no busy waiting rooms, no rush.",
  },
  {
    name: "Private Memberships",
    note: "Customizable, interchangeable services with monthly rollover of unused sessions.",
  },
  {
    name: "Telemedicine Access",
    note: "Physician consultations and reviews wherever you are.",
  },
  {
    name: "Flexible Payment",
    note: "Cherry financing, FSA/HSA cards, and PPO super-billing for eligible services.",
  },
  {
    name: "In-Suite Only: Icoone®",
    note: "Icoone® Lymphatic Drainage is offered in the suite only — every other service is available as a concierge service.",
  },
];

function ServiceColumn({ title, items }: { title: string; items: { name: string; note: string }[] }) {
  return (
    <div className="rounded-sm border border-[color:var(--brass)]/25 bg-[color:var(--ocean)] p-6 sm:p-8">
      <h3 className="font-display text-2xl tracking-tight text-[color:var(--stone)]">{title}</h3>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item.name} className="border-b border-[color:var(--brass)]/15 pb-4 last:border-0 last:pb-0">
            <div className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--brass)]" aria-hidden />
              <div>
                <div className="text-sm font-semibold text-[color:var(--stone)]">{item.name}</div>
                <div className="mt-1 text-sm leading-relaxed text-[color:var(--mist)]">{item.note}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function KianServices() {
  return (
    <section>
      <h2 className="type-title text-[color:var(--stone)]">Services at KIAN Privé</h2>
      <p className="type-body mt-4 max-w-2xl text-[color:var(--mist)]">
        In-clinic treatments and concierge care for the building — lymphatic drainage, recovery, aesthetics, and
        physician-led wellness.
      </p>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <ServiceColumn title="Clinic services" items={clinic} />
        <ServiceColumn title="Concierge services" items={concierge} />
      </div>
    </section>
  );
}
