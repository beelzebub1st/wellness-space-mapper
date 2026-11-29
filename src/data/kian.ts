import kianTreatment from "@/assets/kian-treatment.jpg";
import kianOffice from "@/assets/kian-office.jpg";
import kianBathMale from "@/assets/kian-bathroom-male.jpg";
import kianBathFemale from "@/assets/kian-bathroom-female.jpg";

import type { Room } from "./types";

export const treatmentRoom: Room = {
  n: "Room 01 · Front",
  name: "Treatment & Consultation",
  device:
    "Icoone® Laser Med · Portable Sink · Hydraulic Table · Small Desk · 2 Black Velvet & Gold Chairs · Lighted Shelves · Back-Wall Door to Office",
  sqft: "≈ 220 sq ft",
  image: kianTreatment,
  theme: "gold",
  wide: true,
};

export const officeRoom: Room = {
  n: "Room 02 · Back",
  name: "Private Executive Office",
  device: "Consultation · Planning · Private Workspace · Connected Door",
  sqft: "≈ 160 sq ft",
  image: kianOffice,
  theme: "mauve",
  wide: true,
};

export const bathroomMale: Room = {
  n: "Restroom · Men",
  name: "Men's Restroom",
  device: "2 Stalls · 2 Sinks · Deep Ocean Teal & Radiant Gold",
  sqft: "≈ 90 sq ft",
  image: kianBathMale,
  theme: "male",
};

export const bathroomFemale: Room = {
  n: "Restroom · Women",
  name: "Women's Restroom",
  device: "2 Stalls · 2 Sinks · Tiffany Blue, Cream & Gold",
  sqft: "≈ 90 sq ft",
  image: kianBathFemale,
  theme: "female",
};

export const kianStats: [string, string][] = [
  ["4", "Rooms"],
  ["1", "Treatment & Consultation"],
  ["1", "Executive Office"],
  ["2", "Restrooms · 2 Stalls Each"],
];

export const kianCopy = {
  brand: "KIAN Privé by Wellness Tech",
  title: "Private Suite Floor Plan",
  tagline: "Concierge Clinic · Lymphatic Drainage · Connected Executive Office",
  subtitle: "Front Treatment Room · Small Sink · Compact Desk · Connected Door · Back Executive Office",
  description:
    "KIAN Privé by Wellness Tech is an established clinic specializing in lymphatic drainage and a concierge location offering onsite and concierge services to the attached fitness center and other wellness tenants in the building. Every service is designed to care for the patient in every aspect of life — from prevention and detoxification to maintaining good health, beauty, and total wellness.",
  suiteTitle: "Two-Room Concierge Suite",
  suiteSummary:
    "Front treatment room with compact desk, small sink, and a back-wall door leading directly to the private executive office.",
};
