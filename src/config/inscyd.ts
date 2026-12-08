// Central config for the INSCYD test — single source of truth for the pricing
// page, its JSON-LD and checkout link.
//
// Payment happens via a one-off Stripe Payment Link (no subscription). The link
// URL is injected from the build environment.
//
// STRIPE PLACEHOLDER — Kosta: create one one-off €299 Stripe Price + Payment
// Link for the test and set the URL in .env (NEXT_PUBLIC_STRIPE_LINK_INSCYD).
// Core clients pay €229 (promotion code); Performance and PRO have it included. Set the Payment
// Link's confirmation page to redirect to /contact/ so the athlete can agree a
// date after paying.

import { PAYMENT_FALLBACK_PATH } from "./pricing";

export const INSCYD_CURRENCY = "EUR";

export const INSCYD_TEST = {
  name: "INSCYD PPD test",
  price: 299,
};

// Fall back to the contact page until the Payment Link is configured, so the
// CTA is never a dead link.
export const INSCYD_CHECKOUT_HREF =
  process.env.NEXT_PUBLIC_STRIPE_LINK_INSCYD || PAYMENT_FALLBACK_PATH;

export function formatEuro(amount: number): string {
  return Number.isInteger(amount) ? `€${amount}` : `€${amount.toFixed(2)}`;
}

// Shared with the route's FAQPage JSON-LD, so the copy lives here rather than
// in the client component.
export const INSCYD_FAQ = [
  {
    question: "Do I need to be coached by you?",
    answer:
      "No. The test is open to everyone for €299. Core clients pay €229, and it's included in Performance (every 6 months) and PRO (every 4 months).",
  },
  {
    question: "Can I do the test outside Leipzig?",
    answer: "Yes. The remote protocol runs on your own power meter or smart trainer.",
  },
  {
    question: "How often should I test?",
    answer:
      "Most athletes test 2–5 times a year: a baseline in the off-season, then retests when training phases or zones change. Every three months works well for most.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "Cycling: your bike with a power meter or a smart trainer. Running: a GPS watch.",
  },
  {
    question: "I'm a triathlete. Can I test both sports?",
    answer: "Yes. Each test covers one sport, so book one test per sport.",
  },
];
