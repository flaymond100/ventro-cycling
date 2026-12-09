"use client";

import { Navbar, Footer } from "@/components";
import Faq from "../faq";
import { CalendlyWidget } from "@/components/widget";
import { ThemedLogo } from "@/components/themed-logo";
import { IntroCallButton } from "@/components/intro-call-button";
import { PHOTOS as SITE_PHOTOS } from "@/config/photos";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

// ── Tokens ────────────────────────────────────────────────────────────────
const T = {
  ink: "var(--bg)",
  char: "var(--surface)",
  steel: "var(--line)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
  dim: "var(--muted)",
  hair: "var(--line)",
};

// ── Copy ──────────────────────────────────────────────────────────────────
// First-person throughout. Bio verbatim per positioning brief.
const BIO = [
  "I'm not a retired pro selling nostalgia, and I'm not an algorithm. I'm a working engineer, a father and a competitive cyclist: Gran Fondo World Championship rider, multiple top-10 finisher at big international races, founder of NRC International Team and sports director of Prolog Cycling Team in Leipzig.",
  "I coach the way I train. As an INSCYD-certified coach, I build every plan on your actual data (power, metabolic profile, recovery) and on the honest constraint most plans ignore: you have a job and a life. My job is to make sure every hour you can give the bike returns the maximum.",
  "As sports director of Prolog Cycling Team, I run a women's road team's whole season: race programme, training camps and race-day decisions. Managing a squad taught me that the best plan is the one an athlete can actually execute, week after week, around a real life. That's what I build for every rider I coach.",
  "I keep my roster small on purpose. Fewer athletes, more attention, better results.",
];

// Real photos of Kosta. Swap files in src/config/photos.ts.
const PHOTOS = [
  { label: "Racing", ...SITE_PHOTOS.racing },
  { label: "Testing", ...SITE_PHOTOS.swimTesting },
  { label: "Descending", ...SITE_PHOTOS.descent },
];

const FOR = [
  "You're training for a gran fondo, a road race, or a long-course triathlon — and you have a job, a family, and maybe 6–12 hours a week.",
  "You own a power meter (or a smart trainer) and you want your numbers to actually mean something.",
  "You want a coach who adapts the plan when life happens, not a PDF that expires.",
];

const NOT_FOR = [
  "You're looking for the cheapest generic plan on the internet.",
  "You want motivation, not structure. I'll hold you accountable — I won't chase you.",
  "You're not willing to train with data.",
];

// ── Motion ────────────────────────────────────────────────────────────────
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const rise = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } },
};

const AboutUs = () => (
  <section
    className="pt-32 px-6 pb-24 md:px-12"
    style={{ background: T.ink, color: T.bone }}
  >
    <div className="mx-auto max-w-5xl">
      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-mono uppercase mb-4"
        style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.gold }}
      >
        ◎ Who I am
      </motion.p>

      {/* Poster H1 */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="font-semibold mb-10"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(44px, 8vw, 104px)",
          lineHeight: 0.9,
          letterSpacing: "-0.015em",
          color: T.bone,
        }}
      >
        Coached by{" "}
        <br />
        <span style={{ color: T.gold }}>
          Kostiantyn Garbar.
        </span>
      </motion.h1>

      <div className="mb-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
      {/* Portrait: after the headline on mobile, beside the bio from lg (sticky while the bio scrolls). */}
      <motion.figure
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden lg:sticky lg:top-24 lg:order-2 lg:max-w-none"
        style={{ background: T.char, border: `1px solid ${T.hair}`, borderRadius: 12 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_PHOTOS.portrait.src}
          alt={SITE_PHOTOS.portrait.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: SITE_PHOTOS.portrait.position }}
        />
      </motion.figure>

      {/* Bio — first person */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="lg:order-1"
      >
        {BIO.map((para, i) => (
          <motion.p
            key={i}
            variants={rise as any}
            className="text-lg leading-relaxed mb-5"
            style={{ color: T.mist }}
          >
            {para}
          </motion.p>
        ))}
        <motion.div
          variants={rise as any}
          className="my-10 flex flex-wrap items-center gap-x-12 gap-y-6 py-8"
          style={{ borderTop: `1px solid ${T.hair}`, borderBottom: `1px solid ${T.hair}` }}
        >
          <div>
            <ThemedLogo name="prolog" height={48} />
            <p className="mt-3 font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
              Sports Director
            </p>
          </div>
          <div>
            <div className="flex items-end" style={{ height: 48 }}>
              <ThemedLogo name="nrc" height={38} />
            </div>
            <p className="mt-3 font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
              Founder
            </p>
          </div>
          <div>
            <div className="flex items-end" style={{ height: 48 }}>
              <ThemedLogo name="inscyd" height={24} style={{ marginBottom: 6 }} />
            </div>
            <p className="mt-3 font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
              Certified coach
            </p>
          </div>
        </motion.div>
        <motion.div variants={rise as any} className="flex flex-wrap items-center gap-3">
          <IntroCallButton />
          <Link
            href="/plans-and-pricing"
            className="group inline-flex h-12 items-center gap-2 rounded-lg px-7 text-sm font-medium"
            style={{ color: T.bone, border: `1px solid ${T.hair}` }}
          >
            See plans
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
      </div>

      {/* Race photos — placeholder slots */}
      <p
        className="font-mono uppercase mb-6"
        style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.dim }}
      >
        ◎ On the road
      </p>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-20"
      >
        {PHOTOS.map(({ label, alt, src, position }, i) => (
          <motion.figure
            key={label}
            data-theme="dark"
            variants={rise as any}
            className="relative aspect-[4/5] overflow-hidden"
            style={{ background: T.char, border: `1px solid ${T.hair}`, borderRadius: 12 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: position }}
            />
            <figcaption
              className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5"
              style={{ background: "linear-gradient(0deg, rgba(18,17,14,0.85) 0%, rgba(18,17,14,0) 100%)" }}
            >
              <span className="font-mono" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.gold }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.bone }}>
                {label}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      {/* Divider */}
      <div className="mb-16" style={{ height: 1, background: T.hair }} />

      {/* Who this is for / not for */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="grid grid-cols-1 gap-px md:grid-cols-2"
        style={{ border: `1px solid ${T.hair}` }}
      >
        {/* For */}
        <motion.div
          variants={rise as any}
          className="p-8"
          style={{ background: T.char, borderRight: `1px solid ${T.hair}` }}
        >
          <h2
            className="font-semibold mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(20px, 2.5vw, 30px)",
              letterSpacing: "-0.012em",
              color: T.bone,
            }}
          >
            Who this is for
          </h2>
          <ul className="flex flex-col gap-4">
            {FOR.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check
                  size={18}
                  className="mt-0.5 shrink-0"
                  style={{ color: T.gold }}
                />
                <span className="text-base leading-relaxed" style={{ color: T.mist }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Not for */}
        <motion.div
          variants={rise as any}
          className="p-8"
          style={{ background: T.char }}
        >
          <h2
            className="font-semibold mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(20px, 2.5vw, 30px)",
              letterSpacing: "-0.012em",
              color: T.bone,
            }}
          >
            Who this is NOT for
          </h2>
          <ul className="flex flex-col gap-4">
            {NOT_FOR.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <X
                  size={18}
                  className="mt-0.5 shrink-0"
                  style={{ color: T.dim }}
                />
                <span className="text-base leading-relaxed" style={{ color: T.dim }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <AboutUs />
      <CalendlyWidget />
      <Faq />
      <Footer />
    </>
  );
}
