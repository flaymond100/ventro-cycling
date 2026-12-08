"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { IntroCallButton } from "@/components/intro-call-button";
import { PHOTOS } from "@/config/photos";

/**
 * Ventro — Home hero + "why a coach" section.
 * Design system: warm ink ground, one gold accent per screen, Inter Tight
 * display, JetBrains Mono for numbers and labels, pill buttons.
 * Copy source: positioning-vs-coaching-apps.md (headline A, subhead, bullets).
 */

// ── Tokens ────────────────────────────────────────────────────────────────
const tokens = {
  ink: "#12110E",
  graphite: "#1C1A16",
  steel: "#302C25",
  fog: "#A39E94",
  bone: "#F4F4F2",
  mist: "#E4E4DE",
  gold: "#ECD06F",
};

// ── Copy ──────────────────────────────────────────────────────────────────
const COPY = {
  eyebrow: "1:1 road cycling coaching · Leipzig & online",
  h1a: "Apps adapt to your numbers.",
  h1b: "Ventro adapts to you.",
  body:
    "Personal coaching for amateur road cyclists who want more than an algorithm. A plan built around your race and your week, adjusted every week by a coach who reads your rides and knows why they went the way they did.",
  bullets: [
    "A plan written for your target event, not a template",
    "Weekly adjustments and feedback on your key sessions",
    "Direct line to your coach, from first session to race day",
  ],
  micro: "20 minutes, free, no obligation.",
  human:
    "Coached by Kostiantyn Garbar: INSCYD-certified coach, Gran Fondo World Championship rider, sports director of Prologue Cycling Team.",
  secondary: "See plans",
  secondaryHref: "/plans-and-pricing",
  // Stats strip. TODO: Kosta confirm "50+" can be substantiated (UWG).
  meta: [
    ["1:1", "One named coach"],
    ["INSCYD", "Certified testing"],
    ["50+", "Athletes coached since 2022"],
    ["14d", "Refund window"],
  ],
};

const WHY = [
  {
    code: "01",
    title: "Built around your race",
    body: "Apps optimise FTP. I prepare you for a specific course, field and format: taper, openers, pacing and fuelling included.",
  },
  {
    code: "02",
    title: "A coach who asks why",
    body: "An algorithm sees a failed interval. I see five hours of sleep, a work trip or a hard group ride, and change the week.",
  },
  {
    code: "03",
    title: "Real accountability",
    body: "Apps don't notice when you disappear for ten days. I do, and I rebuild the plan around kids, travel and illness.",
  },
];

// ── Motion (fade and rise 16 px, 400 ms ease-out) ─────────────────────────
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const rise = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

// ── Bits ──────────────────────────────────────────────────────────────────
function Label({ children, color = tokens.gold }: { children: React.ReactNode; color?: string }) {
  return (
    <motion.p
      variants={rise as any}
      className="font-mono text-[12px] uppercase tracking-[0.1em]"
      style={{ color }}
    >
      {children}
    </motion.p>
  );
}

function Backdrop() {
  // Real photo + warm-ink scrim (the only gradient the design system allows).
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('${PHOTOS.hero.src}')`,
          backgroundPosition: PHOTOS.hero.position,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, ${tokens.ink} 0%, ${tokens.ink}F2 38%, ${tokens.ink}B3 62%, ${tokens.ink}33 100%)`,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `linear-gradient(0deg, ${tokens.ink} 0%, ${tokens.ink}00 40%)`,
        }}
      />
    </>
  );
}

function MetaRow() {
  return (
    <motion.div
      variants={rise as any}
      className="relative z-10 mt-20 grid grid-cols-2 md:grid-cols-4"
      style={{ borderTop: `1px solid ${tokens.steel}` }}
    >
      {COPY.meta.map(([n, l], i) => (
        <div
          key={l}
          className="px-4 py-6 md:px-6 md:py-8"
          style={{
            borderRight: i < COPY.meta.length - 1 ? `1px solid ${tokens.steel}` : "none",
          }}
        >
          <div
            className="font-mono"
            style={{
              fontSize: "clamp(28px, 3.4vw, 44px)",
              fontWeight: 500,
              letterSpacing: "-0.02em",
              lineHeight: 1,
              color: tokens.bone,
            }}
          >
            {n}
          </div>
          <div
            className="mt-3 font-mono uppercase"
            style={{ fontSize: 12, letterSpacing: "0.1em", color: tokens.fog }}
          >
            {l}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

function WhyCoach() {
  return (
    <section className="px-6 py-32 md:px-12" style={{ background: tokens.graphite }}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="mx-auto max-w-[1200px]"
      >
        <Label>Why a coach, not an app</Label>
        <motion.h2
          variants={rise as any}
          className="mt-4 max-w-3xl font-semibold"
          style={{
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: tokens.bone,
          }}
        >
          Your plan, your race, your coach. Not an algorithm.
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY.map(({ code, title, body }) => (
            <motion.div
              key={code}
              variants={rise as any}
              className="p-10"
              style={{ background: tokens.ink, border: `1px solid ${tokens.steel}`, borderRadius: 20 }}
            >
              <span className="font-mono text-[12px] tracking-[0.1em]" style={{ color: tokens.fog }}>
                {code}
              </span>
              <h3
                className="mt-6 font-semibold"
                style={{ fontSize: 22, letterSpacing: "-0.02em", color: tokens.bone }}
              >
                {title}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.55]" style={{ color: tokens.fog }}>
                {body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={rise as any} className="mt-16 flex flex-wrap items-center gap-6">
          <IntroCallButton />
          <span className="text-sm" style={{ color: tokens.fog }}>
            {COPY.micro}
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
function Home() {
  return (
    <>
      <section
        className="relative min-h-screen overflow-hidden px-6 pb-16 pt-32 md:px-12"
        style={{ background: tokens.ink, color: tokens.bone }}
      >
        <Backdrop />

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="relative z-20 mx-auto flex max-w-[1200px] flex-col items-start"
        >
          <Label>{COPY.eyebrow}</Label>

          <motion.h1
            variants={rise as any}
            className="mt-6 max-w-4xl font-semibold"
            style={{
              fontSize: "clamp(44px, 6.4vw, 84px)",
              lineHeight: 1.0,
              letterSpacing: "-0.045em",
              color: tokens.bone,
            }}
          >
            {COPY.h1a}
            <br />
            <span style={{ color: tokens.gold }}>{COPY.h1b}</span>
          </motion.h1>

          <motion.p
            variants={rise as any}
            className="mt-8 max-w-2xl leading-[1.55]"
            style={{ color: tokens.mist, fontSize: "clamp(17px, 1.3vw, 19px)" }}
          >
            {COPY.body}
          </motion.p>

          <motion.ul variants={rise as any} className="mt-8 flex flex-col gap-3">
            {COPY.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[16px] leading-[1.5]" style={{ color: tokens.mist }}>
                <span aria-hidden className="mt-[9px] h-px w-4 shrink-0" style={{ background: tokens.fog }} />
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={rise as any} className="mt-10 flex flex-wrap items-center gap-3">
            <IntroCallButton />
            <Link
              href={COPY.secondaryHref}
              className="group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium"
              style={{ color: tokens.bone, border: `1px solid ${tokens.steel}` }}
            >
              {COPY.secondary}
              <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
          <motion.p variants={rise as any} className="mt-4 text-sm" style={{ color: tokens.fog }}>
            {COPY.micro}
          </motion.p>

          <motion.p
            variants={rise as any}
            className="mt-10 max-w-2xl text-[15px] leading-[1.5]"
            style={{ color: tokens.fog }}
          >
            {COPY.human}
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="relative z-20 mx-auto max-w-[1200px]"
        >
          <MetaRow />
        </motion.div>
      </section>

      <WhyCoach />
    </>
  );
}

export default Home;
