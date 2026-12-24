"use client";

import { Footer } from "@/components";
import Faq from "../faq";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutMe } from "@/components/about-me";
import { JsonLd } from "@/components/json-ld";

// ── Tokens ────────────────────────────────────────────────────────────────
const T = {
  ink: "var(--bg)",
  char: "var(--surface)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
  dim: "var(--muted)",
  hair: "var(--line)",
};

// ── Motion ────────────────────────────────────────────────────────────────
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const rise = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } },
};

// ── Data ──────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "John",
    quotes: [
      "I started training with Kostiantyn about a year ago, and it's been a game changer. I didn't have much cycling experience as I had just started training on Zwift, and wanted to get better at Zwift racing. With Kostiantyn's training, my Zwift racing score went from 145 to almost 300 in 6 months and was getting on the podium in C division.",
      "My cycling journey has transformed, with my FTP increasing from 160 to 255 watts. Kostiantyn's dedication to my progress, weekly check-ins, and personalized plans have made a world of difference. I would highly recommend to anyone who is looking for a coach. He's the man!",
    ],
  },
  {
    name: "Olly",
    quotes: [
      "Working with Kostiantyn has been a game-changer for my cycling. His structured training plans gave me the focus and consistency I needed—not only did I increase my FTP, but I also achieved one of my biggest goals: winning a Zwift Racing League race.",
      "Kostiantyn guided me to become the best version of myself on the bike. He delivered everything he promised and often went above and beyond. I can't recommend him highly enough—if you're serious about improving, Kostiantyn is the coach you want in your corner.",
    ],
  },
  {
    name: "Amy",
    quotes: [
      "Going into my first season of racing in the women's Bundesliga this year, I was looking for support not just for developing my power, but also for racing strategies, positioning and tactics, nutrition, and recovery.",
      "I have really appreciated the high level of personalised support that Kostiantyn provides. I am super excited for the next season!",
    ],
  },
  {
    name: "Mark",
    quotes: [
      "When I started working with Kostiantyn, my main goal was to build the strength and endurance to take on long, challenging races like a Gran Fondo. Kostiantyn changed everything. His structured plans gave me clarity and purpose.",
      "Over time, my FTP jumped by more than 40 watts, and I became smarter with how I train, race, and recover. One of my proudest moments was riding the Gran Fondo in Austria in 2025. I feel fitter, faster, and more confident than ever on the bike.",
    ],
  },
];

const reviewSchema = {
  "@context": "https://schema.org",
  "@graph": TESTIMONIALS.map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    itemReviewed: { "@id": "https://www.ventrocycling.com/#organization" },
    reviewBody: t.quotes.join(" "),
  })),
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function TestimonialCard({ name, quotes }: (typeof TESTIMONIALS)[number]) {
  return (
    <motion.figure
      variants={rise as any}
      className="grid gap-6 p-6 md:grid-cols-[200px_1fr] md:gap-10 md:p-10"
      style={{ background: T.char, border: `1px solid ${T.hair}`, borderRadius: 12 }}
    >
      <figcaption className="flex items-center gap-4 md:flex-col md:items-start">
        <span
          aria-hidden
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold md:h-20 md:w-20 md:text-3xl"
          style={{ background: T.ink, border: `1px solid ${T.hair}`, color: T.gold }}
        >
          {initials(name)}
        </span>
        <span className="text-lg font-semibold" style={{ color: T.bone }}>
          {name}
        </span>
      </figcaption>
      <blockquote className="max-w-[68ch] space-y-4 text-base leading-relaxed" style={{ color: T.mist }}>
        {quotes.map((q) => (
          <p key={q}>{q}</p>
        ))}
      </blockquote>
    </motion.figure>
  );
}

const Testimonials = () => (
  <section
    className="pt-32 px-6 pb-24 md:px-12"
    style={{ background: T.ink, color: T.bone }}
  >
    <div className="mx-auto max-w-6xl">
      <JsonLd data={reviewSchema} />
      {/* Headline */}
      <h1
        className="font-semibold mb-14"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(40px, 6vw, 80px)",
          lineHeight: 0.92,
          letterSpacing: "-0.015em",
          color: T.bone,
        }}
      >
        What my{" "}
        <span style={{ color: T.gold }}>
          athletes say.
        </span>
      </h1>

      {/* Cards */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="grid grid-cols-1 gap-4"
      >
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.name} {...t} />
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <div className="mt-16 flex flex-col items-start gap-4" style={{ borderTop: `1px solid ${T.hair}`, paddingTop: "2.5rem" }}>
        <p className="text-base" style={{ color: T.mist }}>
          Want to train with me as well?
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/plans-and-pricing">
            <button
              className="group inline-flex items-center gap-2 h-12 rounded-lg px-7 font-semibold text-sm"
              style={{ background: T.gold, color: T.ink }}
            >
              See Plans
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
          <Link href="/free-4-week-ftp-builder-plan">
            <button
              className="group inline-flex items-center gap-2 h-12 rounded-lg px-7 font-medium text-sm"
              style={{ background: "transparent", color: T.bone, border: `1px solid ${T.hair}` }}
            >
              Free 4-Week Plan →
            </button>
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default function TestimonialsPage() {
  return (
    <>
      <Testimonials />
      <AboutMe />
      <Faq />
      <Footer />
    </>
  );
}
