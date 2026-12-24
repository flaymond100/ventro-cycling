"use client";

import { Footer } from "@/components";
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
// First-person throughout, in Kostiantyn's own voice.
const BIO = [
  "I'm not a retired pro with an old-school coaching approach. I'm an engineer with a normal job, a father and a cyclist who still races. I've ridden the Gran Fondo World Championships and finished in the top 10 several times at big international races. I founded NRC International Team, and I'm sports director of Prolog Cycling Team in Leipzig.",
  "I coach the way I train. I'm an INSCYD-certified coach, so I build every plan on your own data: power, metabolic profile and recovery. I also plan around something most plans ignore: you have a job and a life. So my job is to get the most out of every hour you can give to the bike.",
  "At Prolog I run the whole season of a women's road team: race programme, training camps and decisions on race day. It taught me that the best plan is the one you can really do, week after week, next to everything else in your life. So that's what I build for every rider I coach.",
  "I keep my roster small on purpose. With fewer athletes I have more time for each one, and the results are better.",
];

// Real photos of Kosta. Swap files in src/config/photos.ts.
const PHOTOS = [
  { label: "Racing", ...SITE_PHOTOS.racing },
  { label: "Team", ...SITE_PHOTOS.teamTalk },
  { label: "Testing", ...SITE_PHOTOS.swimTesting },
  { label: "Lab Test", ...SITE_PHOTOS.testing },
];

const FOR = [
  "You are training for a gran fondo, a road race or a long-course triathlon, and you also have a job, a family and maybe 6–12 hours a week.",
  "You have a power meter (or a smart trainer) and you want to know what your numbers mean.",
  "You want a coach who changes the plan when life happens. A PDF can't do that.",
];

const NOT_FOR = [
  "You want the cheapest generic plan on the internet.",
  "You only want motivation, without structure. I will hold you accountable, but I won't chase you.",
  "You don't want to train with data.",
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
          src={SITE_PHOTOS.teamDirector.src}
          alt={SITE_PHOTOS.teamDirector.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: SITE_PHOTOS.teamDirector.position }}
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
            {/* Logos are centered on one line; -3px offsets the blank edge in the Prolog file. */}
            <div className="flex items-center" style={{ height: 48, marginLeft: -3 }}>
              <ThemedLogo name="prolog" height={48} />
            </div>
            <p className="mt-3 font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
              Sports Director
            </p>
          </div>
          <div>
            <div className="flex items-center" style={{ height: 48 }}>
              <ThemedLogo name="nrc" height={38} />
            </div>
            <p className="mt-3 font-mono uppercase" style={{ fontSize: 12, letterSpacing: "0.1em", color: T.dim }}>
              Founder
            </p>
          </div>
          <div>
            <div className="flex items-center" style={{ height: 48 }}>
              <ThemedLogo name="inscyd" height={24} />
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
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-20"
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
      <AboutUs />
      <CalendlyWidget />
      <Faq />
      <Footer />
    </>
  );
}
