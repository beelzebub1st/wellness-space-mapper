import imoove from "@/assets/imoove.jpg";
import joaFitness from "@/assets/joa-fitness.jpg";
import joaTreatment1 from "@/assets/joa-treatment-01.jpg";
import joaTreatment2 from "@/assets/joa-treatment-02.jpg";
import joaTreatment3 from "@/assets/joa-treatment-03.jpg";
import joaWashroom from "@/assets/joa-washroom.jpg";

import type { Room } from "./types";

export const mainFitness: Room = {
  n: "Main Room",
  name: "Fitness & Movement Floor",
  device:
    "Reformer Pilates · iMoove® by Allcare · Free Weights · Functional Training · Black Shock-Resistant Foam Floor",
  sqft: "≈ 1,100 sq ft",
  image: joaFitness,
  theme: "fitness",
  wide: true,
};

export const imooveDetail: Room = {
  n: "Main Room · Station A",
  name: "iMoove® Platform Station",
  device: "iMoove® by Allcare · Neuromuscular · Rehab",
  sqft: "Within main room",
  image: imoove,
  theme: "mauve",
};

export const treatmentRooms: Room[] = [
  {
    n: "Treatment 01",
    name: "Medical Treatment Room",
    device: "Exam · Assessment · Device Therapy",
    sqft: "≈ 160 sq ft",
    image: joaTreatment1,
    theme: "teal",
  },
  {
    n: "Treatment 02",
    name: "Therapy & Recovery Room",
    device: "Manual Therapy · Recovery · IV",
    sqft: "≈ 160 sq ft",
    image: joaTreatment2,
    theme: "sage",
  },
  {
    n: "Treatment 03",
    name: "Eastern Medicine Treatment Room",
    device: "Acupuncture · Cupping · Herbal Therapy",
    sqft: "≈ 160 sq ft",
    image: joaTreatment3,
    theme: "mauve",
  },
];

export const washroom: Room = {
  n: "Washroom 01",
  name: "Unisex Washroom",
  device: "Sink · Vanity · No Shower · No Stalls",
  sqft: "≈ 70 sq ft",
  image: joaWashroom,
  theme: "teal",
  wide: false,
};

export const joaStats: [string, string][] = [
  ["2,600", "Total Sq Ft"],
  ["1", "Floor"],
  ["1", "Main Fitness Room"],
  ["3", "Treatment Rooms"],
  ["1", "Washroom"],
];

export const joaAllocation: [string, number][] = [
  ["Main Fitness Room (Reformer Pilates · iMoove®)", 1100],
  ["Treatment Rooms (3 × 160)", 480],
  ["Washroom", 70],
  ["Circulation, Storage & Utility", 950],
];

export const joaCopy = {
  brand: "JOA by Wellness Tech",
  title: "Satellite Office Floor Plan",
  tagline: "2,600 sq ft · Single Floor",
  subtitle: "1 Main Fitness Room (Reformer Pilates · iMoove®) · 3 Treatment Rooms · 1 Washroom",
  description:
    "JOA by Wellness Tech is an established west coast partnership location serving the Orange County and Los Angeles area. Every service is designed to care for the patient in every aspect of life — from prevention and recovery to maintaining good health and wellness.",
};
