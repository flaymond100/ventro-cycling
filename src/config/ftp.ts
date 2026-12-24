// Reference data for the FTP calculator page. Shared by the calculator, the
// tables under it and the route's FAQPage JSON-LD.

export type Gender = "male" | "female";

/** FTP is estimated as 95% of the best 20-minute average power. */
export const FTP_FROM_20_MIN = 0.95;

// Lowest W/kg for each level, strongest first.
export const LEVELS = [
  { key: "worldClass", name: "World class", male: 5.8, female: 5.1 },
  { key: "exceptional", name: "Exceptional", male: 5.3, female: 4.6 },
  { key: "excellent", name: "Excellent", male: 4.7, female: 4.1 },
  { key: "veryGood", name: "Very good", male: 4.1, female: 3.5 },
  { key: "good", name: "Good", male: 3.5, female: 3.0 },
  { key: "moderate", name: "Moderate", male: 2.9, female: 2.8 },
  { key: "fair", name: "Fair", male: 2.3, female: 2.5 },
  { key: "novice2", name: "Novice 2", male: 1.7, female: 1.9 },
  { key: "novice1", name: "Novice 1", male: 0, female: 0 },
] as const;

export type LevelKey = (typeof LEVELS)[number]["key"];

export function levelFor(wkg: number, gender: Gender): LevelKey {
  return (LEVELS.find((l) => wkg >= l[gender]) ?? LEVELS[LEVELS.length - 1]).key;
}

// Coggan power zones. `to` is the top of the zone in % of FTP.
export const ZONES = [
  { code: "Z1", name: "Active recovery", use: "Easy spinning between hard days", to: 55 },
  { code: "Z2", name: "Endurance", use: "Long, steady rides", to: 75 },
  { code: "Z3", name: "Tempo", use: "Brisk, controlled riding", to: 90 },
  { code: "Z4", name: "Threshold", use: "Hard efforts around your FTP", to: 105 },
  { code: "Z5", name: "VO2max", use: "Intervals of about 3 to 8 minutes", to: 120 },
  { code: "Z6", name: "Anaerobic capacity", use: "Short, very hard efforts", to: 150 },
  { code: "Z7", name: "Neuromuscular", use: "Sprints", to: null },
];

/** Zone limits as text, in % of FTP or, when an FTP is given, in watts. */
export function zoneRange(index: number, ftp?: number): string {
  const top = (i: number) => {
    const pct = ZONES[i].to as number;
    return ftp ? Math.round((ftp * pct) / 100) : pct;
  };
  if (index === 0) return `≤${top(0)}`;
  const from = top(index - 1) + 1;
  return ZONES[index].to === null ? `${from}+` : `${from}–${top(index)}`;
}

export const CONVERSION_FTP = [150, 200, 250, 300, 350, 400];
export const CONVERSION_WEIGHTS = [60, 70, 80, 90];

export const FTP_FAQ = [
  {
    question: "How do I convert FTP to W/kg?",
    answer:
      "Divide your FTP in watts by your body weight in kilograms. A 70 kg rider with an FTP of 250 W has 250 ÷ 70 = 3.57 W/kg.",
  },
  {
    question: "How is FTP calculated from a 20-minute test?",
    answer:
      "Take your average power for the best 20 minutes you can hold and multiply it by 0.95. An average of 300 W gives an estimated FTP of 285 W.",
  },
  {
    question: "What is a good FTP for a cyclist?",
    answer:
      "Watts per kilogram says more than watts alone. On this page's scale, “good” starts at 3.5 W/kg for men and 3.0 W/kg for women. The most useful comparison is your own number from a few months ago.",
  },
  {
    question: "How accurate is the 20-minute test?",
    answer:
      "It is an estimate. The 95% rule is an average, and riders with a strong sprint often get a number that is too high. Pacing, heat and fatigue change the result too.",
  },
  {
    question: "When should I test my FTP again?",
    answer:
      "After a training block, or when your zones clearly feel too easy or too hard. Use the same bike, power meter and warm-up each time so the results compare.",
  },
];
