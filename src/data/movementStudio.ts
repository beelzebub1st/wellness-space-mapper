import fitness from "@/assets/fitness.jpg";
import joaFitness from "@/assets/joa-fitness.jpg";
import imoove from "@/assets/imoove.jpg";

export const joaMovementPanels = [
  {
    id: "reformer",
    title: "Reformer Pilates",
    meta: "Three wood-framed reformers",
    summary:
      "Guided strength, core stability, flexibility, and postural work — from first sessions through advanced practice.",
    image: joaFitness,
    points: [
      "Three wood-framed reformer machines for progressive programming",
      "Suitable for beginners through advanced practice",
      "Small-group and one-on-one sessions on the open floor",
      "Integrated rehab-to-performance sequencing with iMoove® nearby",
    ],
  },
  {
    id: "movement-floor",
    title: "Fitness & Movement Floor",
    meta: "≈ 1,100 sq ft open studio",
    summary:
      "One open movement floor with shock-resistant foam, radiant brass lighting, and stations from rehab to performance.",
    image: imoove,
    points: [
      "Black shock-resistant foam floor for comfort, stability, and protection",
      "iMoove® by Allcare neuromuscular platform for 3D physiological movement",
      "Free weights, squat rack, cable rig, and cardio along the windows",
      "Towel service and adjacent fitness laundry on the same floor",
    ],
  },
];

export const flagshipMovementPanels = [
  {
    id: "reformer-flagship",
    title: "Reformer Pilates",
    meta: "Clinical-grade reformer work",
    summary:
      "Precision reformer sessions for core, posture, and controlled strength — complementary to the flagship rehab wing.",
    image: joaFitness,
    points: [
      "Guided reformer programming for stability, flexibility, and postural correction",
      "Pairs with therapy and recovery rooms on the clinical treatment wing",
      "Progressive resistance suitable for rehab return-to-train pathways",
      "Quiet, focused sessions inside the longevity facility setting",
    ],
  },
  {
    id: "performance-floor",
    title: "Performance Fitness Floor",
    meta: "Free weights · Functional · Open floor",
    summary:
      "An open performance floor for functional strength and conditioning beside recovery modalities like sauna, HBOT, and cold plunge.",
    image: fitness,
    points: [
      "Free weights and functional training on an open performance floor",
      "Steps from therapy, recovery, and locker amenities",
      "Supports longevity and athletic conditioning goals",
      "Designed for seamless flow between training and recovery",
    ],
  },
];

export const joaMovementCopy = {
  heading: "Reformer Pilates & Movement Floor",
  lead: "JOA’s main studio gathers reformer Pilates, iMoove®, strength, and cardio in one open floor — so members move from rehabilitation to performance in a single session.",
};

export const flagshipMovementCopy = {
  heading: "Movement & Performance",
  lead: "Alongside clinical treatment and recovery, the flagship hosts reformer-informed training and an open performance floor for lasting strength and mobility.",
};
