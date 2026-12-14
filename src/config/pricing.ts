// Central config for the coaching tiers.
// Source of truth: Ventro Coaching Packages & Diagnostics v2 (8 Dec 2026).
//
// Payment happens via Stripe Payment Links (no Stripe JS on the page). The link
// URLs are injected from the build environment so they are not hardcoded in JSX.
//
// ┌─ STRIPE PLACEHOLDERS ─────────────────────────────────────────────────────┐
// │ Kosta: create NEW recurring Stripe Prices and one Payment Link each:      │
// │   Core         €175 / month   -> NEXT_PUBLIC_STRIPE_LINK_CORE              │
// │   Performance  €250 / month   -> NEXT_PUBLIC_STRIPE_LINK_PERFORMANCE       │
// │ Enable "Allow promotion codes" for 1:1 team rates (never shown publicly). │
// │ Paste the URLs into .env (the Pages build reads the committed .env).      │
// │ Until then every "Start" button falls back to /contact/.                  │
// │ Do NOT reuse or edit the old €120/€150/€100/€300 price objects: existing  │
// │ subscribers stay on them until a separate, consented migration.          │
// └───────────────────────────────────────────────────────────────────────────┘

export const PRICE_CORE = 175;
export const PRICE_PERFORMANCE = 250;
export const INSCYD_PRICE_CORE_CLIENT = 229;

export const STRIPE_LINK_CORE = process.env.NEXT_PUBLIC_STRIPE_LINK_CORE ?? "";
export const STRIPE_LINK_PERFORMANCE =
  process.env.NEXT_PUBLIC_STRIPE_LINK_PERFORMANCE ?? "";

// Where the PRO tier button routes (application, NOT Stripe). PRO has no
// public price anywhere: page, meta, schema or alt text.
export const PRO_APPLICATION_PATH = "/pro-application/";

// PRO capacity, shown as a "2/4 Spots Left" label on the PRO card.
// Update PRO_SPOTS_LEFT by hand when an athlete joins or leaves.
export const PRO_SPOTS_TOTAL = 4;
export const PRO_SPOTS_LEFT = 2;

// Fallback used until a Payment Link is configured, so the CTA is never a dead
// link. Once the env vars are set, the Stripe checkout takes over.
export const PAYMENT_FALLBACK_PATH = "/contact/";

// Free 20-minute intro call (Calendly), embedded on its own page.
export const INTRO_CALL_URL = "https://calendly.com/konstantin-garbar";
export const BOOK_CALL_PATH = "/book-a-call/";
