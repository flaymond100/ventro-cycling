// Training apps and devices athletes can use with Ventro coaching, shown as a
// logo wall on the homepage. Icons live in /public/image/apps/ (192 px WebP).
//
// Frame them as compatibility ("works with"), never as partners or sponsors:
// none of these brands has endorsed Ventro.
//
// `name` is the alt text. Leave it empty only while a brand is unconfirmed:
// the icon then renders as decorative (alt="") instead of with a wrong name.

export type App = { slug: string; name: string };

export const APPS: App[] = [
  { slug: "trainingpeaks", name: "TrainingPeaks" },
  { slug: "garmin-connect", name: "Garmin Connect" },
  { slug: "strava", name: "Strava" },
  { slug: "zwift", name: "Zwift" },
  { slug: "trainerroad", name: "TrainerRoad" },
  { slug: "wahoo", name: "Wahoo" },
  { slug: "hammerhead", name: "Hammerhead Karoo" },
  { slug: "tacx-training", name: "Garmin Tacx Training" },
  { slug: "xert", name: "Xert" },
  { slug: "trainerday", name: "TrainerDay" },
  { slug: "oura", name: "Oura" },
  // Unconfirmed brands, named after what the icon shows. Add the real name.
  { slug: "cyclist-app", name: "" }, // white rider on yellow wheels
  { slug: "swoosh-app", name: "" }, // yellow and white swoosh on purple
  { slug: "e-app", name: "" }, // white block "E" on navy
  { slug: "red-circle-app", name: "" }, // red circle with a white bar
  { slug: "pulse-app", name: "" }, // white pulse line on crimson
  { slug: "heart-app", name: "" }, // teal geometric heart on navy
];
