// Central config for the INSCYD tests — single source of truth for the pricing
// page, its JSON-LD and checkout links.
//
// Two tests:
//   PPD (Power Performance Decoder) — power-based, done remotely on the
//     athlete's own power meter or smart trainer. Included in Performance and PRO.
//   Lactate test — blood-lactate protocol, in person in Leipzig.
//
// Payment happens via one-off Stripe Payment Links (no subscription). The link
// URLs are injected from the build environment.
//
// STRIPE PLACEHOLDER — Kosta: create one one-off Stripe Price + Payment Link
// per test and set the URLs in .env:
//   PPD test      €179 -> NEXT_PUBLIC_STRIPE_LINK_INSCYD_PPD
//   Lactate test  €299 -> NEXT_PUBLIC_STRIPE_LINK_INSCYD (Core clients pay €229
//                         via a promotion code)
// Set each Payment Link's confirmation page to redirect to /contact/ so the
// athlete can agree a date after paying.

import { PAYMENT_FALLBACK_PATH } from "./pricing";

export const INSCYD_CURRENCY = "EUR";

// Fall back to the contact page until a Payment Link is configured, so the
// CTA is never a dead link.
export const INSCYD_PPD_TEST = {
  name: "INSCYD PPD test",
  short: "Power test, remote",
  price: 179,
  checkoutHref: process.env.NEXT_PUBLIC_STRIPE_LINK_INSCYD_PPD || PAYMENT_FALLBACK_PATH,
};

export const INSCYD_LACTATE_TEST = {
  name: "INSCYD lactate test",
  short: "Lactate test, in Leipzig",
  price: 299,
  checkoutHref: process.env.NEXT_PUBLIC_STRIPE_LINK_INSCYD || PAYMENT_FALLBACK_PATH,
};

export const INSCYD_TESTS = [INSCYD_PPD_TEST, INSCYD_LACTATE_TEST];

export function formatEuro(amount: number): string {
  return Number.isInteger(amount) ? `€${amount}` : `€${amount.toFixed(2)}`;
}

// Shared with the route's FAQPage JSON-LD, so the copy lives here rather than
// in the client component.
export const INSCYD_FAQ = [
  {
    question: "What's the difference between the two tests?",
    answer:
      "The PPD test is based on power. You ride a short protocol on your own power meter or smart trainer, wherever you live. For the lactate test we meet in Leipzig, and I also take blood-lactate samples during the test. With both you get your metabolic profile, training zones and a debrief.",
  },
  {
    question: "Do I need to be coached by you?",
    answer:
      "No, both tests are open to everyone. The PPD test is €179 and the lactate test is €299. Core clients pay €229 for the lactate test. A PPD test is included in Performance and PRO.",
  },
  {
    question: "Can I do the test outside Leipzig?",
    answer: "Yes. You can do the PPD test remotely on your own power meter or smart trainer. Only the lactate test is in Leipzig.",
  },
  {
    question: "How often should I test?",
    answer:
      "Most athletes test 2–5 times a year. Do the first one in the off-season as a baseline, then test again when your training phase or zones change. I'd say every three months works well for most.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "For cycling, your bike with a power meter or a smart trainer. For running, a GPS watch.",
  },
  {
    question: "I'm a triathlete. Can I test both sports?",
    answer: "Yes. One test covers one sport, so please book one test per sport.",
  },
];
