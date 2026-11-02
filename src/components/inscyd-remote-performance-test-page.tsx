"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  Flame,
  HeartPulse,
  Mountain,
} from "lucide-react";
import { INSCYD_CHECKOUT_HREF, INSCYD_FAQ, INSCYD_TEST, formatEuro } from "@/config/inscyd";

// ── Tokens ────────────────────────────────────────────────────────────────
const T = {
  ink: "#0B0D10",
  char: "#14181D",
  steel: "#2A3039",
  bone: "#F4F4F2",
  mist: "#E4E4DE",
  lime: "#D9FF00",
  dim: "rgba(244,244,242,0.55)",
  hair: "rgba(244,244,242,0.14)",
};

// ── Copy ──────────────────────────────────────────────────────────────────
const MARKERS = [
  { label: "VO2max", icon: HeartPulse },
  { label: "VLamax", icon: Flame },
  { label: "FatMax", icon: Activity },
  { label: "Anaerobic Threshold", icon: Mountain },
];

const INCLUDED = [
  "Full INSCYD metabolic profile (VO2max, VLamax, FatMax, anaerobic threshold)",
  "Personal training zones (power and heart rate)",
  "Carbohydrate and fat use across intensities, for fuelling",
  "Written results summary",
  "30-minute debrief call",
];

const STEPS = [
  { code: "01", title: "Book Your Test", body: "Pay online, one-off." },
  { code: "02", title: "Agree a Date", body: "We fix a date and I send you the protocol." },
  { code: "03", title: "Do the Test", body: "Remote or with me on site." },
  {
    code: "04",
    title: "Get Your Results",
    body: "Profile, zones and fuelling guidance, plus a debrief call.",
  },
];

// ── Motion ────────────────────────────────────────────────────────────────
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const rise = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } },
};

// ── Shared pieces ─────────────────────────────────────────────────────────
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-mono uppercase mb-4"
      style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.lime }}
    >
      {children}
    </p>
  );
}

function SectionHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <>
      <Eyebrow>◎ {eyebrow}</Eyebrow>
      <h2
        className="font-bold uppercase"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(24px, 3vw, 40px)",
          letterSpacing: "-0.03em",
          color: T.bone,
        }}
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-3xl text-base leading-relaxed" style={{ color: T.mist }}>
          {intro}
        </p>
      ) : null}
    </>
  );
}

function CtaLink({
  href,
  label,
  primary,
  className = "",
}: {
  href: string;
  label: string;
  primary?: boolean;
  className?: string;
}) {
  const external = href.startsWith("http");
  const classes = `group inline-flex items-center justify-center gap-2 px-5 py-4 font-semibold text-sm ${className}`;
  const style = primary
    ? { background: T.lime, color: T.ink }
    : { background: "transparent", color: T.bone, border: `1px solid ${T.hair}` };

  const inner = (
    <>
      {label}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} style={style}>
      {inner}
    </Link>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check size={16} className="mt-0.5 shrink-0" style={{ color: T.lime }} />
          <span className="text-sm leading-relaxed" style={{ color: T.mist }}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function InscydRemotePerformanceTestPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main style={{ background: T.ink, color: T.bone }} className="px-6 pb-24 pt-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* 1 — Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Eyebrow>◎ INSCYD Metabolic Testing</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-extrabold uppercase mb-6"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(38px, 6vw, 84px)",
            lineHeight: 0.92,
            letterSpacing: "-0.04em",
            color: T.bone,
          }}
        >
          Know Your Engine,{" "}
          <span style={{ background: T.lime, color: T.ink, padding: "0 0.18em" }}>
            Train With Precision.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="max-w-3xl text-lg leading-relaxed"
          style={{ color: T.mist }}
        >
          INSCYD metabolic testing in Leipzig and remotely. Find out your VO2max, VLamax, FatMax and anaerobic threshold, and get training zones built on your physiology, not on guesswork.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <CtaLink
            href={INSCYD_CHECKOUT_HREF}
            label={`Book Your Test · ${formatEuro(INSCYD_TEST.price)}`}
            primary
          />
          <CtaLink href="#how-it-works" label="How It Works" />
        </motion.div>

        <div className="mt-24 space-y-24">
          {/* 2 — What is INSCYD */}
          <section>
            <SectionHeader
              eyebrow="The Test"
              title="What Is INSCYD"
              intro="INSCYD builds a full metabolic profile from a short, structured test. It shows how your aerobic and anaerobic systems work together, what limits your performance and how to train to improve it. Your results translate directly into personal training zones and fuelling guidance. Available for cycling and running."
            />
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={container}
              className="mt-8 grid grid-cols-2 gap-px md:grid-cols-4"
              style={{ border: `1px solid ${T.hair}` }}
            >
              {MARKERS.map((marker, i) => {
                const Icon = marker.icon;
                return (
                  <motion.div
                    key={marker.label}
                    variants={rise as any}
                    className="p-6"
                    style={{ background: T.char, border: `1px solid ${T.hair}` }}
                  >
                    <Icon size={18} style={{ color: T.bone }} />
                    <p className="mt-3 text-sm font-semibold" style={{ color: T.bone }}>
                      {marker.label}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </section>

          {/* 3 — Pricing */}
          <section id="pricing" className="scroll-mt-28">
            <SectionHeader eyebrow="Pricing" title="One Test, One Price" />
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
              className="mt-10 grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:p-10"
              style={{
                background: T.char,
                border: `1px solid ${T.lime}`,
                boxShadow: "0 24px 60px -28px rgba(217,255,0,0.35)",
              }}
            >
              <div className="flex flex-col justify-between gap-6">
                <div>
                  <h3
                    className="font-bold uppercase"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 22,
                      letterSpacing: "-0.02em",
                      color: T.bone,
                    }}
                  >
                    {INSCYD_TEST.name}
                  </h3>
                  <p
                    className="mt-4"
                    style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-0.03em", color: T.bone, lineHeight: 1 }}
                  >
                    {formatEuro(INSCYD_TEST.price)}
                  </p>
                  {/* TODO: Kostiantyn confirm VAT/Kleinunternehmer wording */}
                  <p className="mt-3 text-xs leading-relaxed" style={{ color: T.dim }}>
                    Incl. VAT. One-off payment, no subscription.
                  </p>
                </div>
                <CtaLink
                  href={INSCYD_CHECKOUT_HREF}
                  label="Book Your Test"
                  primary
                  className="w-full sm:w-auto sm:self-start"
                />
              </div>
              <div>
                <p
                  className="mb-5 font-mono uppercase"
                  style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.dim }}
                >
                  What's Included
                </p>
                <CheckList items={INCLUDED} />
              </div>
            </motion.div>
          </section>

          {/* 4 — How it works */}
          <section id="how-it-works">
            <SectionHeader eyebrow="Process" title="How It Works" />
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={container}
              className="mt-8 grid grid-cols-1 gap-px md:grid-cols-4"
              style={{ border: `1px solid ${T.hair}` }}
            >
              {STEPS.map(({ code, title, body }) => (
                <motion.div
                  key={code}
                  variants={rise as any}
                  className="p-6"
                  style={{ background: T.char, border: `1px solid ${T.hair}` }}
                >
                  <span className="font-mono block mb-4" style={{ fontSize: 11, letterSpacing: "0.14em", color: T.lime }}>
                    {code}
                  </span>
                  <h3 className="mb-2 text-base font-semibold" style={{ color: T.bone }}>
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: T.mist }}>
                    {body}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* 5 — FAQ */}
          <section>
            <SectionHeader eyebrow="Questions" title="FAQ" />
            <div className="mt-8" style={{ borderTop: `1px solid ${T.hair}` }}>
              {INSCYD_FAQ.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} style={{ borderBottom: `1px solid ${T.hair}` }}>
                    <button
                      className="flex w-full items-start gap-4 py-5 text-left"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="font-mono shrink-0 mt-0.5" style={{ fontSize: 11, letterSpacing: "0.14em", color: T.lime }}>
                        Q{String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-semibold text-base" style={{ color: T.bone }}>
                        {item.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className="shrink-0 mt-1 transition-transform duration-300"
                        style={{ color: T.dim, transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pl-12 text-base leading-relaxed" style={{ color: T.mist }}>
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 6 — Final CTA */}
          <section className="p-8 md:p-12" style={{ background: T.char, border: `1px solid ${T.hair}` }}>
            <Eyebrow>◎ Ready When You Are</Eyebrow>
            <h2
              className="font-bold uppercase"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(24px, 3vw, 40px)",
                letterSpacing: "-0.03em",
                color: T.bone,
              }}
            >
              Stop Guessing Your Zones
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed" style={{ color: T.mist }}>
              Book your first INSCYD test and get a training plan built on your physiology.
            </p>
            <CtaLink href={INSCYD_CHECKOUT_HREF} label="Book Your Test" primary className="mt-6" />
          </section>
        </div>
      </div>
    </main>
  );
}
