"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  STRIPE_LINK_CORE,
  STRIPE_LINK_PERFORMANCE,
  PRO_APPLICATION_PATH,
  PRO_SPOTS_LEFT,
  PRO_SPOTS_TOTAL,
  PAYMENT_FALLBACK_PATH,
  PRICE_CORE,
  PRICE_PERFORMANCE,
  INSCYD_PRICE_CORE_CLIENT,
} from "@/config/pricing";
import { INSCYD_TESTS, formatEuro } from "@/config/inscyd";
import { IntroCallButton } from "@/components/intro-call-button";

// ── Tokens ────────────────────────────────────────────────────────────────
const T = {
  ink: "var(--bg)",
  char: "var(--surface)",
  steel: "var(--line)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
  alert: "var(--alert)",
  dim: "var(--muted)",
  hair: "var(--line)",
};

// ── Tiers ─────────────────────────────────────────────────────────────────
// Source: Ventro Coaching Packages & Diagnostics v2 (8 Dec 2026).
// PRO intentionally has NO price anywhere (page, meta, schema, alt text).
// Team rates are agreed 1:1 and never shown publicly.
type Tier = {
  id: "core" | "performance" | "pro";
  name: string;
  price: string | null; // null => "By application", never a number
  priceLabel?: string;
  headline: string;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
  badge?: string;
  badgeTone?: "accent" | "alert"; // default accent (gold)
};

const TIERS: Tier[] = [
  {
    id: "core",
    name: "Core",
    price: formatEuro(PRICE_CORE),
    headline: "Structure that fits your week.",
    tagline: "For committed riders who want a real plan and a real coach who checks in.",
    features: [
      "Onboarding call and goal setting",
      "Weekly plan, written every Friday for the week or 2 weeks ahead",
      "Zones from a FTP test or your last INSCYD test",
      "Feedback on key sessions",
      "Check-in video call every 3 months",
      "What's app/Telegram support, reply within 24 hours",
      "Up to 3 target events per season, each with a 30-min race-week briefing",
      // `INSCYD PPD test at the client price (${formatEuro(INSCYD_PRICE_CORE_CLIENT)})`,
    ],
    cta: "Start with Core",
  },
  {
    id: "performance",
    name: "Performance",
    price: formatEuro(PRICE_PERFORMANCE),
    headline: "For riders who race.",
    tagline: "For competitive men and women who are aiming for high results.",
    features: [
      "Everything in Core, plus:",
      "Plan adjusted during the week when fatigue, illness or life changes things",
      "Multisport: cycling, running, or triathlon",
      "Full season plan with unlimited target events",
      "Pacing and fuelling plan for each A-race, plus a post-race debrief",
      "1 video call per month",
      "Chat reply within 2-4 hours",
      "INSCYD PPD (power-test) test every 6 months included",
    ],
    cta: "Start Performance",
    featured: true,
    badge: "For racers",
  },
  {
    id: "pro",
    name: "PRO",
    price: null,
    priceLabel: "By application",
    headline: "Your coach, on call.",
    tagline: `For athletes with a business, a family and big goals. Max ${PRO_SPOTS_TOTAL} athletes.`,
    features: [
      "Everything in Performance, plus:",
      "Possibility for a private 1-on-1 training camps",
      "Plan built around business travel, family weeks and hotel gyms, re-planned the same day",
      "Direct WhatsApp/Phone line",
      "Monthly video calls, up to 3 per month when needed",
      "INSCYD PPD (power-test) test every 3 months included",
      "Priority scheduling for in-person testing in Leipzig",
      "Pacing, fuelling and gear/position review for key races",
    ],
    cta: "Apply for PRO",
    badge: PRO_SPOTS_LEFT > 0 ? `${PRO_SPOTS_LEFT}/${PRO_SPOTS_TOTAL} Spots Left` : "Waiting List",
    badgeTone: "alert",
  },
];

function tierHref(id: Tier["id"]): string {
  if (id === "pro") return PRO_APPLICATION_PATH;
  const link = id === "core" ? STRIPE_LINK_CORE : STRIPE_LINK_PERFORMANCE;
  // STRIPE PLACEHOLDER: empty until Kosta pastes the Payment Link into .env.
  // Falls back to the contact page so the CTA is never a dead link.
  return link || PAYMENT_FALLBACK_PATH;
}

// ── Copy ──────────────────────────────────────────────────────────────────
const STEPS = [
  {
    code: "01",
    title: "Book a free intro call",
    body: "20 minutes to talk about your goals, your week and your race calendar, so you pick the right plan.",
  },
  {
    code: "02",
    title: "Sign up and kick off",
    body: "Pick your plan and fill in a short questionnaire. In the onboarding call we go through your training history, current level and life outside the bike.",
  },
  {
    code: "03",
    title: "Start training",
    body: "Your plan lands in TrainingPeaks every Friday for the week ahead, and changes when your week does.",
  },
];

// ── Motion ────────────────────────────────────────────────────────────────
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const rise = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

// ── Tier card ───────────────────────────────────────────────────────────────
function TierCta({ id, featured, label }: { id: Tier["id"]; featured?: boolean; label: string }) {
  const href = tierHref(id);
  const external = href.startsWith("http");
  const className =
    "group mt-10 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg px-7 text-sm font-semibold";
  // One gold button per screen: only the recommended plan gets the gold fill.
  const style = featured
    ? { background: T.gold, color: T.ink }
    : { background: "transparent", color: T.bone, border: `1px solid ${T.steel}` };

  const inner = (
    <>
      {label}
      <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {inner}
    </Link>
  );
}

function TierCard({ tier }: { tier: Tier }) {
  const { name, price, priceLabel, headline, tagline, features, cta, featured, badge, badgeTone } = tier;

  return (
    <motion.div
      variants={rise as any}
      className="relative flex flex-col overflow-hidden p-8 md:p-10"
      style={{ background: T.char, border: `1px solid ${T.steel}`, borderRadius: 12 }}
    >
      {featured && (
        <span aria-hidden className="absolute inset-x-0 top-0 h-[2px]" style={{ background: T.gold }} />
      )}
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold" style={{ fontSize: 22, letterSpacing: "-0.02em", color: T.bone }}>
          {name}
        </h3>
        {badge && badgeTone === "alert" ? (
          // Scarcity pill: the PRO selling point, so it gets a red tint, border and a live dot.
          <span
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 font-mono uppercase"
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: T.alert,
              background: `color-mix(in srgb, ${T.alert} 12%, transparent)`,
              border: `1px solid color-mix(in srgb, ${T.alert} 45%, transparent)`,
            }}
          >
            <span aria-hidden className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping"
                style={{ background: T.alert }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: T.alert }} />
            </span>
            {badge}
          </span>
        ) : badge ? (
          <span className="font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.gold }}>
            {badge}
          </span>
        ) : null}
      </div>

      {/* Price — PRO never shows a number */}
      <div className="mt-6 flex items-baseline gap-2">
        {price ? (
          <>
            <span
              className="font-mono"
              style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.02em", color: T.bone, lineHeight: 1 }}
            >
              {price}
            </span>
            <span className="font-mono" style={{ fontSize: 13, color: T.dim }}>
              / month
            </span>
          </>
        ) : (
          <span
            className="font-mono"
            style={{ fontSize: 24, fontWeight: 500, color: T.bone, lineHeight: 1.2 }}
          >
            {priceLabel}
          </span>
        )}
      </div>

      <p className="mt-6 font-semibold" style={{ fontSize: 17, color: T.bone }}>
        {headline}
      </p>
      <p className="mt-2 text-[15px] leading-[1.5]" style={{ color: T.dim }}>
        {tagline}
      </p>

      <div className="my-8 h-px" style={{ background: T.steel }} />

      <ul className="flex flex-col gap-3">
        {features.map((f, i) => {
          const isLead = i === 0 && f.endsWith("plus:");
          return (
            <li key={f} className="flex items-start gap-3">
              {isLead ? null : (
                <Check size={16} strokeWidth={2} className="mt-1 shrink-0" style={{ color: T.dim }} />
              )}
              <span
                className={`text-[15px] leading-[1.5] ${isLead ? "font-semibold" : ""}`}
                style={{ color: isLead ? T.bone : T.mist }}
              >
                {f}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Push CTA to the bottom so cards align */}
      <div className="mt-auto">
        <TierCta id={tier.id} featured={featured} label={cta} />
      </div>
    </motion.div>
  );
}

/**
 * The three full plan cards, shared by this page and the homepage.
 * Animates with the nearest parent motion element ("hidden" → "show").
 */
export function PlanCards({ className = "" }: { className?: string }) {
  return (
    <motion.div variants={container} className={`grid grid-cols-1 gap-6 lg:grid-cols-3 ${className}`}>
      {TIERS.map((tier) => (
        <TierCard key={tier.id} tier={tier} />
      ))}
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export function Prices() {
  return (
    <>
      <section className="px-6 pb-32 pt-32 md:px-12" style={{ background: T.ink, color: T.bone }}>
        <div className="mx-auto max-w-[1200px]">
          <motion.div initial="hidden" animate="show" variants={container}>
            <motion.p
              variants={rise as any}
              className="font-mono uppercase"
              style={{ fontSize: 12, letterSpacing: "0.1em", color: T.gold }}
            >
              Coaching plans & pricing
            </motion.p>

            <motion.h1
              variants={rise as any}
              className="mt-4 max-w-4xl font-semibold"
              style={{
                fontSize: "clamp(40px, 6vw, 76px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                color: T.bone,
              }}
            >
              Coaching built around your data and your life.
            </motion.h1>

            <motion.p
              variants={rise as any}
              className="mt-8 max-w-2xl leading-[1.55]"
              style={{ color: T.mist, fontSize: 19 }}
            >
              Apps give you a plan. Ventro gives you an INSCYD-certified coach who reads your numbers, knows your
              week and adjusts when life happens.
            </motion.p>

            <motion.div variants={rise as any} className="mt-10 flex flex-wrap items-center gap-3">
              <IntroCallButton variant="secondary" />
              <Link
                href="/free-4-week-ftp-builder-plan"
                className="inline-flex h-12 items-center px-2 text-sm font-medium underline-offset-4 hover:underline"
                style={{ color: T.dim }}
              >
                Or start with the free 4-week plan
              </Link>
            </motion.div>
          </motion.div>

          {/* Tiers */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="mt-20">
            <PlanCards />
          </motion.div>

         
        </div>
      </section>

      {/* INSCYD */}
      <section className="px-6 py-32 md:px-12" style={{ background: T.char, color: T.bone }}>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 lg:grid-cols-2"
        >
          <div>
            <motion.p
              variants={rise as any}
              className="font-mono uppercase"
              style={{ fontSize: 12, letterSpacing: "0.1em", color: T.gold }}
            >
              INSCYD testing
            </motion.p>
            <motion.h2
              variants={rise as any}
              className="mt-4 font-semibold"
              style={{ fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.012em" }}
            >
              Your FTP is one number. The test shows the whole engine.
            </motion.h2>
            <motion.p variants={rise as any} className="mt-6 leading-[1.55]" style={{ color: T.mist, fontSize: 17 }}>
              VO2max, VLamax, FatMax and your real threshold, measured remotely with a power test on your own power
              meter, or with a lactate test in Leipzig. You leave with precise zones and a clear answer to &ldquo;what should I train next?&rdquo;
            </motion.p>
          </div>

          <motion.div
            variants={rise as any}
            className="flex flex-col justify-between p-10"
            style={{ background: T.ink, border: `1px solid ${T.steel}`, borderRadius: 12 }}
          >
            <div>
              <ul className="flex flex-col gap-6">
                {INSCYD_TESTS.map((test) => (
                  <li key={test.name} className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-semibold" style={{ fontSize: 17 }}>
                        {test.name}
                      </p>
                      <p className="mt-1 font-mono" style={{ fontSize: 13, color: T.dim }}>
                        {test.short}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono" style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1 }}>
                        {formatEuro(test.price)}
                      </span>
                      <span className="font-mono" style={{ fontSize: 13, color: T.dim }}>
                        one-off
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <ul className="mt-10 flex flex-col gap-3 text-[15px] leading-[1.5]" style={{ color: T.mist }}>
                <li className="flex justify-between gap-4" style={{ borderBottom: `1px solid ${T.steel}`, paddingBottom: 12 }}>
                  <span>Core clients</span>
                  <span className="font-mono">Lactate test {formatEuro(INSCYD_PRICE_CORE_CLIENT)}</span>
                </li>
                <li className="flex justify-between gap-4" style={{ borderBottom: `1px solid ${T.steel}`, paddingBottom: 12 }}>
                  <span>Performance</span>
                  <span className="font-mono">PPD every 6 months, included</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>PRO</span>
                  <span className="font-mono">PPD every 4 months, included</span>
                </li>
              </ul>
            </div>
            <Link
              href="/inscyd-remote-performance-test#pricing"
              className="group mt-10 inline-flex h-12 items-center justify-center gap-2 self-start rounded-lg px-7 text-sm font-semibold"
              style={{ border: `1px solid ${T.steel}`, color: T.bone }}
            >
              Choose Your Test
              <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* How it works */}
      <section className="px-6 py-32 md:px-12" style={{ background: T.ink, color: T.bone }}>
        <div className="mx-auto max-w-[1200px]">
          <p className="font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
            How it works
          </p>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {STEPS.map(({ code, title, body }) => (
              <motion.div
                key={code}
                variants={rise as any}
                className="p-10"
                style={{ background: T.char, border: `1px solid ${T.steel}`, borderRadius: 12 }}
              >
                <span className="font-mono block" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
                  {code}
                </span>
                <h3 className="mt-6 font-semibold" style={{ fontSize: 20, letterSpacing: "-0.02em", color: T.bone }}>
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55]" style={{ color: T.mist }}>
                  {body}
                </p>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-12">
            <IntroCallButton />
          </div>
        </div>
      </section>
    </>
  );
}
