export interface HealthTip {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  keyPoints: string[];
  pharmacistNote: string;
  iconName: string;
}

export const HEALTH_TIPS_DATA: HealthTip[] = [
  {
    id: "tip-1",
    title: "Safe Storage: Why Medicine Temperature Matters",
    category: "Medicine Safety",
    readTime: "3 min read",
    date: "Healthcare Advisory",
    summary: "Storing medicines in direct sunlight, damp bathrooms, or high temperatures can degrade their chemical potency and efficacy.",
    keyPoints: [
      "Keep standard tablets in a cool, dry place away from kitchen steam and direct sunlight (below 25°C).",
      "Insulins, eye drops (after opening as labeled), and vaccines must strictly remain in refrigerator cold-chain (2°C - 8°C). Never freeze them.",
      "Always check the expiry date and batch code stamped on the blister strip before consuming."
    ],
    pharmacistNote: "If your medication has changed color, odor, or texture, consult our pharmacist before taking it.",
    iconName: "ShieldAlert"
  },
  {
    id: "tip-2",
    title: "Antibiotics Discipline: Why Completing the Course is Crucial",
    category: "Prescription Advice",
    readTime: "4 min read",
    date: "Pharmacist Insights",
    summary: "Stopping antibiotic regimens prematurely when you start feeling better causes bacterial resistance and secondary infections.",
    keyPoints: [
      "Never self-medicate with leftover antibiotics from past illnesses.",
      "Complete the exact duration (e.g. 5, 7, or 10 days) specified on your physician's prescription.",
      "Do not share prescribed antibiotics with other family members even if symptoms appear identical."
    ],
    pharmacistNote: "Always take antibiotics with a full glass of water, and follow specific meal timings (before or after food).",
    iconName: "Pill"
  },
  {
    id: "tip-3",
    title: "Managing Hypertension & Blood Sugar at Home",
    category: "Chronic Wellness",
    readTime: "3 min read",
    date: "Preventive Health",
    summary: "Consistent routine monitoring of your BP and glucose levels prevents cardiovascular complications and kidney damage.",
    keyPoints: [
      "Measure Blood Pressure at the same time each day while resting quietly for 5 minutes beforehand.",
      "Maintain a written log or smartphone tracker of fasting and post-prandial (PP) blood sugar readings.",
      "Never skip maintenance doses even if your daily reading appears within normal targets."
    ],
    pharmacistNote: "Bring your digital BP monitor or glucometer to Blue Medix periodically to verify calibration against our clinical standards.",
    iconName: "HeartPulse"
  }
];
