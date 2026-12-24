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
import { INSCYD_FAQ, INSCYD_LACTATE_TEST, INSCYD_PPD_TEST, formatEuro } from "@/config/inscyd";
import { INSCYD_PRICE_CORE_CLIENT } from "@/config/pricing";
import { ThemedLogo } from "@/components/themed-logo";
import { PHOTOS } from "@/config/photos";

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
const MARKERS = [
  { label: "VO2max", icon: HeartPulse },
  { label: "VLamax", icon: Flame },
  { label: "FatMax", icon: Activity },
  { label: "Anaerobic threshold", icon: Mountain },
];

const INCLUDED = [
  "VO2max, VLamax, FatMax and anaerobic threshold",
  "Carb and fat use in every zone, so you know how to fuel",
  "Precise training zones, put straight into your plan",
  "45-minute debrief: what limits you and what to train next",
];

const STEPS = [
  { code: "01", title: "Book your test", body: "You pay online, one time." },
  { code: "02", title: "Agree a date", body: "We agree on a date and I send you the protocol." },
  { code: "03", title: "Do the test", body: "Remotely on your own power meter, or with me in Leipzig." },
  {
    code: "04",
    title: "Get your results",
    body: "You get your profile, zones and fuelling guidance, and we go through it in a 45-minute debrief.",
  },
];

const TEST_OPTIONS = [
  {
    test: INSCYD_PPD_TEST,
    label: "Book PPD Test",
    body: "A power-based protocol on your own power meter or smart trainer. You can do it from anywhere.",
    note: "Included in Performance and PRO.",
  },
  {
    test: INSCYD_LACTATE_TEST,
    label: "Book Lactate Test",
    body: "Power plus blood-lactate samples. We do it together, in person in Leipzig.",
    note: `${formatEuro(INSCYD_PRICE_CORE_CLIENT)} for Core clients.`,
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
function SectionHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <>
      <h2
        className="font-semibold"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(24px, 3vw, 40px)",
          letterSpacing: "-0.02em",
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
  const classes = `group inline-flex items-center justify-center gap-2 h-12 rounded-lg px-7 font-semibold text-sm ${className}`;
  const style = primary
    ? { background: T.gold, color: T.ink }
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
          <Check size={16} className="mt-0.5 shrink-0" style={{ color: T.gold }} />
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
          <div className="mb-8">
            <ThemedLogo name="inscyd" height={28} />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-semibold mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(38px, 6vw, 84px)",
            lineHeight: 0.92,
            letterSpacing: "-0.015em",
            color: T.bone,
          }}
        >
          Your FTP is one number.{" "}
          <span style={{ color: T.gold }}>
            See the whole engine.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="max-w-3xl text-lg leading-relaxed"
          style={{ color: T.mist }}
        >
          INSCYD measures your VO2max, VLamax, FatMax and real threshold. You can do it remotely with a power test on your own power meter, or with a lactate test in Leipzig. After that you have precise zones and know what to train next.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <CtaLink
            href="#pricing"
            label={`Book Your Test · From ${formatEuro(INSCYD_PPD_TEST.price)}`}
            primary
          />
          <CtaLink href="#how-it-works" label="How it works" />
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
          className="relative mt-16 aspect-[4/5] overflow-hidden sm:aspect-[16/9]"
          style={{ borderRadius: 12, border: `1px solid ${T.hair}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTOS.testing.src}
            alt={PHOTOS.testing.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "55% 42%" }}
          />
        </motion.figure>

        <div className="mt-24 space-y-24">
          {/* 2 — What is INSCYD */}
          <section>
            <SectionHeader
              title="What INSCYD shows you"
              intro="INSCYD builds a full metabolic profile from a short, structured test. You see how your aerobic and anaerobic systems work together, what limits you right now and how to train it. From the results you get your own training zones and fuelling guidance. It works for cycling and running."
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
            <SectionHeader title="Two ways to test" />
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={container}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {TEST_OPTIONS.map(({ test, label, body, note }) => (
                <motion.div
                  key={test.name}
                  variants={rise as any}
                  className="flex flex-col justify-between gap-6 p-6 md:p-10"
                  style={{ background: T.char, border: `1px solid ${T.hair}`, borderRadius: 12 }}
                >
                  <div>
                    <p
                      className="font-mono uppercase"
                      style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.dim }}
                    >
                      {test.short}
                    </p>
                    <h3
                      className="mt-3 font-semibold"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 22,
                        letterSpacing: "-0.02em",
                        color: T.bone,
                      }}
                    >
                      {test.name}
                    </h3>
                    <p
                      className="mt-4 font-mono"
                      style={{ fontSize: 48, fontWeight: 500, letterSpacing: "-0.02em", color: T.gold, lineHeight: 1 }}
                    >
                      {formatEuro(test.price)}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed" style={{ color: T.mist }}>
                      {body}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: T.mist }}>
                      {note}
                    </p>
                    {/* TODO: Kostiantyn confirm VAT/Kleinunternehmer wording */}
                    <p className="mt-3 text-xs leading-relaxed" style={{ color: T.dim }}>
                      Incl. VAT. One-off payment, no subscription.
                    </p>
                  </div>
                  <CtaLink
                    href={test.checkoutHref}
                    label={label}
                    primary
                    className="w-full sm:w-auto sm:self-start"
                  />
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
              className="mt-6 p-6 md:p-10"
              style={{ background: T.char, border: `1px solid ${T.hair}`, borderRadius: 12 }}
            >
              <p
                className="mb-5 font-mono uppercase"
                style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.dim }}
              >
                Included in both tests
              </p>
              <CheckList items={INCLUDED} />
            </motion.div>
          </section>

          {/* 4 — How it works */}
          <section id="how-it-works">
            <SectionHeader title="How it works" />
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
                  <span className="font-mono block mb-4" style={{ fontSize: 11, letterSpacing: "0.14em", color: T.gold }}>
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
            <SectionHeader title="FAQ" />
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
                      <span className="font-mono shrink-0 mt-0.5" style={{ fontSize: 11, letterSpacing: "0.14em", color: T.gold }}>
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
          <section className="p-8 md:p-12" style={{ background: T.char, border: `1px solid ${T.hair}`, borderRadius: 12 }}>
            <h2
              className="font-semibold"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(24px, 3vw, 40px)",
                letterSpacing: "-0.02em",
                color: T.bone,
              }}
            >
              Want to know your real zones?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed" style={{ color: T.mist }}>
              Book your first INSCYD test and get a training plan built on your own physiology.
            </p>
            <CtaLink href="#pricing" label="Choose your test" primary className="mt-6" />
          </section>
        </div>
      </div>
    </main>
  );
}
