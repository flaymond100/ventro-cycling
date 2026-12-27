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
  // Wide crop for tablet and desktop (left side already fades to ink for the headline).
  // Focal points for both hero crops are set with responsive classes in Hero (home.tsx).
  hero: {
    src: "/image/hero-outdoor-wide.webp",
    alt: "Kostiantyn Garbar taking an earlobe lactate sample from a rider at the roadside during a training camp",
  },
  // Portrait crop of the same shot, served below the md breakpoint.
  heroMobile: {
    src: "/image/hero-outdoor-portrait.webp",
    alt: "Kostiantyn Garbar taking an earlobe lactate sample from a rider at the roadside during a training camp",
  },
  racing: {
    src: "/image/nrc_kosta.webp",
    alt: "Kostiantyn Garbar racing through a city street in the NRC International Team kit",
    position: "50% 35%",
  },
  // Home "The coach" section, About page portrait and the AboutMe block on the
  // Athletes and Contact pages (all 4:5 frames). The position keeps the face
  // and the Prolog and Ventro logos in view.
  teamDirector: {
    src: "/image/kosta-team-director.webp",
    alt: "Kostiantyn Garbar, Prolog Cycling Team sports director, in a team sweater with Ventro and Prolog logos",
    position: "50% 38%",
  },
  // Prolog team kick-off, Leipzig, 12 Dec 2026. The audience is only seen from behind.
  // Home "Team & races" section (landscape frame).
  teamKickoff: {
    src: "/image/kosta-team-kickoff.webp",
    alt: "Kostiantyn Garbar speaking in front of the Kick-off 2027 slide at the Prolog Cycling Team season kick-off in Leipzig",
    position: "50% 15%",
  },
  // About page photo row (4:5 frame).
  teamTalk: {
    src: "/image/kosta-team-talk.webp",
    alt: "Kostiantyn Garbar standing at a laptop and talking to the Prolog Cycling Team",
    position: "40% 30%",
  },
  // Consulting and talks page, topics section (2:1 frame, 4:3 on phones).
  letsRace: {
    src: "/image/kosta-lets-race.webp",
    alt: "Kostiantyn Garbar pointing at a slide that reads 'Questions? Let's race.' during a talk in Leipzig",
    position: "50% 30%",
  },
  // Consulting and talks page intro (4:5 frame).
  teamBriefing: {
    src: "/image/kosta-team-briefing.webp",
    alt: "Kostiantyn Garbar explaining a point with both hands in front of the Prolog Cycling Team",
    position: "50% 18%",
  },
  testing: {
    src: "/image/inscyd-lactate-test.webp",
    alt: "Kostiantyn Garbar taking a lactate sample from an NRC rider during an INSCYD test in Leipzig",
    position: "55% 45%",
  },
  swimTesting: {
    src: "/image/swim-lactate-test.webp",
    alt: "Lactate sample taken from a swimmer's earlobe at the pool edge during an INSCYD swim test",
    position: "50% 35%",
  },
} satisfies Record<string, Photo>;
