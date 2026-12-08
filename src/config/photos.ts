// Site photography. Real photos of Kosta only, never stock (design system rule).
//
// PHOTO SLOTS — to swap in Instagram photos (@garbar.kos), save the file into
// /public/image/ and change the `src` below. Shortlisted from Instagram:
//   hero      -> close-up climbing shot in the NRC kit
//   racing    -> alpine climb past the snow
//   podium    -> podium, middle step
//   lakeside  -> lakeside ride
// Check the credit first: race photos are often owned by the event photographer.

export type Photo = { src: string; alt: string; position?: string };

export const PHOTOS = {
  hero: {
    src: "/image/France_Downhill_Kosta.webp",
    alt: "Kostiantyn Garbar cornering hard on a descent during a road race",
    position: "70% 30%",
  },
  racing: {
    src: "/image/nrc_kosta.webp",
    alt: "Kostiantyn Garbar racing through a city street in the NRC International Team kit",
    position: "50% 35%",
  },
  portrait: {
    src: "/image/kosta-coach.webp",
    alt: "Portrait of coach Kostiantyn Garbar in the NRC International Team jersey",
    position: "50% 20%",
  },
  descent: {
    src: "/image/France_Downhill_Kosta.webp",
    alt: "Kostiantyn Garbar descending at race pace",
    position: "50% 40%",
  },
} satisfies Record<string, Photo>;
