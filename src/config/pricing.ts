// Central config for the coaching tiers.
// Source of truth: Ventro Coaching Packages & Diagnostics v2 (8 Dec 2026).

export const PRICE_CORE = 175;
export const PRICE_PERFORMANCE = 250;
export const INSCYD_PRICE_CORE_CLIENT = 250;

// Where the PRO tier button routes (application). PRO has no
// public price anywhere: page, meta, schema or alt text.
export const PRO_APPLICATION_PATH = "/pro-application/";

// PRO capacity, shown as a "2/4 Spots Left" label on the PRO card.
// Update PRO_SPOTS_LEFT by hand when an athlete joins or leaves.
export const PRO_SPOTS_TOTAL = 4;
export const PRO_SPOTS_LEFT = 2;

// Where the "Start" and test booking buttons go.
export const CONTACT_PATH = "/contact/";

// Free 30-minute intro call (Calendly), embedded on its own page.
export const INTRO_CALL_URL = "https://calendly.com/konstantin-garbar";
export const BOOK_CALL_PATH = "/book-a-call/";
