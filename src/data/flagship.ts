import reception from "@/assets/reception.jpg";
import examIcoone from "@/assets/exam-icoone.jpg";
import examIcooneImoove from "@/assets/exam-icoone-imoove.jpg";
import imooveDuo from "@/assets/imoove-duo.jpg";
import fitness from "@/assets/fitness.jpg";
import sauna from "@/assets/sauna.jpg";
import hyperbaric from "@/assets/hyperbaric.jpg";
import plunge from "@/assets/plunge.jpg";
import officeExec from "@/assets/office-exec.jpg";
import officeMedical from "@/assets/office-medical.jpg";
import officeAdmin from "@/assets/office-admin.jpg";
import lounge from "@/assets/lounge.jpg";
import exosome from "@/assets/exosome.jpg";
import facial from "@/assets/facial.jpg";
import body from "@/assets/body.jpg";
import iv from "@/assets/iv.jpg";
import holistic from "@/assets/holistic.jpg";
import consult from "@/assets/consult.jpg";
import phlebotomy from "@/assets/phlebotomy.jpg";
import dental from "@/assets/dental.jpg";
import lockerFemale from "@/assets/locker-female.jpg";
import lockerMaleLocal from "@/assets/bathroom-unisex.jpg";
import lab from "@/assets/lab.jpg";
import storage from "@/assets/storage.jpg";
import pharmacy from "@/assets/pharmacy.jpg";
import compounding from "@/assets/compounding.jpg";
import supplyMedical from "@/assets/supply-medical.jpg";
import supplyTowels from "@/assets/supply-towels.jpg";
import laundry from "@/assets/laundry.jpg";
import bathroomMaleLocal from "@/assets/bathroom-second.jpg";
import bathroomFemale from "@/assets/bathroom-female.jpg";
import wellnessLounge from "@/assets/wellness-lounge.jpg";

import type { Room } from "./types";

export const floor1Reception: Room = {
  name: "Main Reception & Entry Lobby",
  device: "Concierge · Check-in · Waiting",
  image: reception,
  theme: "gold",
  wide: true,
};

export const wellnessLoungeRoom: Room = {
  n: "Lounge 01",
  name: "Wellness Lounge",
  device: "Herbal Tea Bar · Relaxation · Member Seating",
  image: wellnessLounge,
  theme: "gold",
  fill: true,
};

export const examRooms: Room[] = [
  {
    n: "Exam 01",
    name: "Medical Examination & Treatment",
    device: "Icoone® Medical · Exam · Treatment",
    image: examIcoone,
    theme: "teal",
  },
  {
    n: "Exam 02",
    name: "Medical Examination & Treatment",
    device: "Icoone® Medical · iMoove® 300m · Exam · Treatment",
    image: examIcooneImoove,
    theme: "teal",
  },
];

export const dentalRoom: Room = {
  n: "Dental 01",
  name: "Holistic Dental Suite",
  device: "Biological Dentistry · Mercury-Free · Airflow",
  image: dental,
  theme: "teal",
};

export const imooveRooms: Room[] = [
  {
    n: "Therapy 01",
    name: "Therapy & Rehabilitation Room",
    device: "2 × iMoove® Machines Side by Side · Rehab · Therapy",
    image: imooveDuo,
    theme: "mauve",
    banner: true,
  },
];

export const consultRooms: Room[] = [
  {
    n: "Consult 01",
    name: "Private Consultation",
    device: "Concierge · Intake · Onboarding",
    image: consult,
    theme: "gold",
  },
  {
    n: "Phlebotomy 01",
    name: "Phlebotomy",
    device: "Phlebotomy · Blood Draw · Lab Specimens",
    image: phlebotomy,
    theme: "teal",
  },
];

export const lockerRooms: Room[] = [
  {
    name: "Men's Locker Room & Showers",
    device: "Lockers · Showers · Grooming",
    image: lockerMaleLocal,
    theme: "male",
  },
  {
    name: "Women's Locker Room & Showers",
    device: "Lockers · Showers · Vanity",
    image: lockerFemale,
    theme: "female",
  },
];

export const floor1Bathrooms: Room[] = [
  {
    n: "Restroom 01",
    name: "Men's Restroom",
    device: "2 Stalls · 2 Sinks · Premium Fixtures",
    image: bathroomMaleLocal,
    theme: "male",
  },
  {
    n: "Restroom 02",
    name: "Women's Restroom",
    device: "2 Stalls · 2 Sinks · Premium Fixtures",
    image: bathroomFemale,
    theme: "female",
  },
];

export const floor2Bathrooms: Room[] = [
  {
    n: "Restroom 03",
    name: "Men's Executive Restroom",
    device: "2 Stalls · 2 Sinks · Executive Finishes",
    image: bathroomMaleLocal,
    theme: "male",
  },
  {
    n: "Restroom 04",
    name: "Women's Executive Restroom",
    device: "2 Stalls · 2 Sinks · Executive Finishes",
    image: bathroomFemale,
    theme: "female",
  },
];

export const fitnessRoom: Room = {
  name: "Performance Fitness",
  device: "Free Weights · Functional · Open Floor",
  image: fitness,
  theme: "fitness",
};

export const recoveryRooms: Room[] = [
  { name: "Red Light Sauna", device: "Infrared · Red Light · Detox", image: sauna, theme: "ember" },
  { name: "Hyperbaric Chamber", device: "HBOT · Oxygen · Healing", image: hyperbaric, theme: "azure" },
  { name: "Cold Plunge", device: "Cryotherapy · Cold Immersion", image: plunge, theme: "ice" },
];

export const treatmentSupply: Room = {
  n: "Supply 01",
  name: "Medical Supply Closet",
  device: "Medical Supplies · Exam Stock · Treatment Linens",
  image: supplyMedical,
  theme: "teal",
};

export const towelSupply: Room = {
  n: "Supply 02",
  name: "Towel Supply Closet",
  device: "Towels · Fitness & Recovery Stock",
  image: supplyTowels,
  theme: "sage",
};

export const laundryRoom: Room = {
  n: "Laundry 01",
  name: "Laundry Room",
  device: "Washers · Dryers · Towel Care",
  image: laundry,
  theme: "sage",
};

export const floor2Offices: Room[] = [
  { name: "Executive Suite", device: "CEO · Founder", image: officeExec, theme: "gold" },
  { name: "Medical Executive Suite", device: "Clinical Leadership", image: officeMedical, theme: "teal" },
  { name: "Operations & Admin", device: "Scheduling · Billing · HR", image: officeAdmin, theme: "mauve" },
  { name: "Clinical Laboratory", device: "Diagnostics · Blood Work · Analysis", image: lab, theme: "teal" },
  {
    n: "Pharmacy 01",
    name: "Pharmacy Dispensary",
    device: "Open to Public · Dispensing · Supplements",
    access: "Public Access",
    image: pharmacy,
    theme: "sage",
  },
  {
    n: "Pharmacy 02",
    name: "Compounding Laboratory",
    device: "Sterile Compounding · Custom Formulations",
    access: "Staff Only",
    image: compounding,
    theme: "teal",
  },
  { name: "Medical Storage", device: "Supplies · Inventory · Sterile Stock", image: storage, theme: "sage" },
  {
    name: "Executive Lounge",
    device: "VIP · Mini Kitchen · Consultation",
    image: lounge,
    theme: "gold",
    wide: true,
  },
];

export const beautyRooms: Room[] = [
  {
    name: "Eastern Medicine Treatment",
    device: "Acupuncture · Herbal Therapy · Holistic Care",
    image: exosome,
    theme: "sage",
  },
  { name: "Luxury Facial Suite", device: "Microcurrent · LED · Oxygen", image: facial, theme: "blush" },
  {
    name: "Body Sculpting & Treatment",
    device: "Icoone® Laser Med · Body Sculpting · Wraps · Detox",
    image: body,
    theme: "blush",
  },
  { name: "IV Therapy & Recovery", device: "IV · NAD+ · Recovery", image: iv, theme: "blush" },
  { name: "Holistic Wellness", device: "Nutrition · Coaching · Mindfulness", image: holistic, theme: "sage" },
];

export const flagshipStats: [string, string][] = [
  ["2", "Floors"],
  ["2", "Medical Exam Rooms"],
  ["1", "Holistic Dental Suite"],
  ["1", "Therapy & Rehab Room"],
  ["1", "Consultation"],
  ["1", "Phlebotomy"],
  ["1", "Wellness Lounge"],
  ["2", "Supply Closets"],
  ["1", "Laundry Room"],
  ["1", "Clinical Lab"],
  ["2", "Pharmacy Rooms"],
  ["1", "Medical Storage"],
  ["4", "Recovery"],
  ["2", "Locker Rooms"],
  ["2", "First Floor Restrooms"],
  ["5", "Beauty & Wellness"],
  ["3", "Executive Offices"],
  ["2", "Executive Restrooms"],
];

export const flagshipCopy = {
  brand: "Wellness Tech",
  title: "Facility Floor Plan",
  tagline: "Intelligent Health. Limitless You.",
  subtitle: "Science · Technology · Eastern Wisdom",
  description:
    "Wellness Tech is the flagship full-service longevity and research facility of The Wellness Tech Group. Every service is designed to care for the patient in every aspect of life — from prevention and early detection to maintaining good health, performance, and total wellness for the long term.",
  floor1Title: "First Floor — Clinical Treatment Wing",
  floor1Summary:
    "Main Reception & Wellness Lounge · 2 Medical Exam & Treatment · 1 Holistic Dental Suite · 1 Therapy & Rehabilitation Room (2 iMoove®) · 1 Consultation · 1 Phlebotomy · 4 Recovery · 2 Large Supply Closets (Medical · Towels) · 1 Laundry Room · 2 Locker Rooms · Men's & Women's Restrooms",
  floor2Title: "Second Floor — Executive & Wellness Suite",
  floor2Summary:
    "Executive Offices · Clinical Laboratory · 2-Room Compounding Pharmacy (Dispensary · Sterile Compounding) · Medical Storage · Beauty Treatment Rooms · Executive Lounge & Consultation · Men's & Women's Executive Restrooms",
};
