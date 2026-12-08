"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ThemedLogo } from "@/components/themed-logo";
import { IntroCallButton } from "@/components/intro-call-button";
import { PHOTOS } from "@/config/photos";
import { ATHLETES } from "@/config/athletes";
import { PRICE_CORE, PRICE_PERFORMANCE } from "@/config/pricing";
import { formatEuro } from "@/config/inscyd";

/**
 * Ventro homepage.
 * Storyline modelled on the Science to Sport analysis (8 Dec 2026): lead with
 * the coach, prove him with names and numbers, then show the plans.
 * Design system: warm ink / graphite sections, one gold accent per screen,
 * Inter Tight display, Inter body, JetBrains Mono for numbers and labels.
 */

// ── Tokens ────────────────────────────────────────────────────────────────
// Fixed warm ink for photo scrims (same in both themes).
const INK = "#12110E";

const t = {
  ink: "var(--bg)",
  graphite: "var(--surface)",
  steel: "var(--line)",
  fog: "var(--muted)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
};

// ── Copy ──────────────────────────────────────────────────────────────────
const LOGOS = {
  inscyd: { src: "/image/logos/inscyd-white.png", alt: "INSCYD" },
  prolog: { src: "/image/logos/prolog-horizontal-white.svg", alt: "Prolog Audare Cycling Team" },
};

const HERO = {
  eyebrow: "1:1 road cycling coaching · Leipzig & online",
  h1a: "Apps adapt to your numbers.",
  h1b: "Ventro adapts to you.",
  body:
    "Personal coaching from a sports director who still races. A plan built around your race and your week, adjusted every week by a coach who reads your rides and knows why they went the way they did.",
  proof: [
    { value: "50+", label: "Athletes coached since 2022" },
    { value: "Sports Director", label: "Prolog Cycling Team" },
    { logo: LOGOS.inscyd, label: "Certified coach" },
  ] as { value?: string; logo?: { src: string; alt: string }; label: string }[],
};

const ROLE_TAGS = [
  "Sports Director · Prolog Cycling Team",
  "Founder · NRC International Team",
  "INSCYD-certified coach",
  "Gran Fondo World Championships",
];

const PROCESS = [
  {
    title: "Test",
    body: "We start with an INSCYD PPD test or a structured field test, so your zones come from your physiology, not a formula.",
  },
  {
    title: "Goals & calendar",
    body: "Your race calendar, training history, work, family and recovery. Everything that decides what load you can actually absorb.",
  },
  {
    title: "Weekly plan",
    body: "Written every Friday for the week ahead and delivered in TrainingPeaks. Every session has a purpose and a target.",
  },
  {
    title: "Adjust every week",
    body: "I read your rides and your feedback, and change the plan when fatigue, illness or life gets in the way.",
  },
];

const PLANS = [
  {
    name: "Core",
    price: formatEuro(PRICE_CORE),
    cadence: "/ month",
    line: "Weekly plan, key-session feedback, 24 h replies, up to 3 target events.",
  },
  {
    name: "Performance",
    price: formatEuro(PRICE_PERFORMANCE),
    cadence: "/ month",
    line: "Plan adjusted mid-week, monthly call, race pacing and fuelling, INSCYD test every 6 months.",
    label: "For racers",
  },
  {
    name: "PRO",
    price: "By application",
    cadence: "max 4",
    line: "Multisport, plans that move with your calendar, direct WhatsApp line, INSCYD every 4 months.",
  },
];

const RESOURCES = [
  {
    label: "Free plan",
    title: "4-week FTP builder",
    body: "A structured block to raise your threshold, free.",
    href: "/free-4-week-ftp-builder-plan",
  },
  {
    label: "Tool",
    title: "FTP calculator",
    body: "See where your W/kg puts you, and what to train next.",
    href: "/ftp-calculator",
  },
  {
    label: "Testing",
    title: "INSCYD PPD test",
    body: "VO2max, VLamax, FatMax and your real threshold, in Leipzig or remote.",
    href: "/inscyd-remote-performance-test",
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

// Joined tiles: cells separated by 1 px hairlines inside one bordered box.
const TILES: React.CSSProperties = {
  background: "var(--line)",
  border: "1px solid var(--line)",
  borderRadius: 12,
};

// ── Shared bits ───────────────────────────────────────────────────────────
function Section({
  n,
  label,
  title,
  intro,
  bg = t.ink,
  children,
}: {
  n: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  bg?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: bg, color: t.bone }}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
        className="mx-auto max-w-[1200px]"
      >
        <motion.p
          variants={rise as any}
          className="font-mono text-[11px] uppercase tracking-[0.25em]"
          style={{ color: t.fog }}
        >
          {n} · {label}
        </motion.p>
        <motion.h2
          variants={rise as any}
          className="mt-4 max-w-3xl font-semibold"
          style={{ fontSize: "clamp(32px, 4.2vw, 52px)", lineHeight: 1.04, letterSpacing: "-0.035em" }}
        >
          {typeof title === "string" ? <AccentTitle text={title} /> : title}
        </motion.h2>
        {intro ? (
          <motion.p
            variants={rise as any}
            className="mt-6 max-w-2xl text-[17px] leading-[1.7] md:text-[19px]"
            style={{ color: t.mist }}
          >
            {intro}
          </motion.p>
        ) : null}
        {children}
      </motion.div>
    </section>
  );
}

// "First part. Last part." → the last sentence in the accent colour.
function AccentTitle({ text }: { text: string }) {
  const i = text.indexOf(". ");
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)} <span style={{ color: t.gold }}>{text.slice(i + 2)}</span>
    </>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-12 items-center gap-2 rounded-lg px-7 text-sm font-medium"
      style={{ color: t.bone, border: `1px solid ${t.steel}` }}
    >
      {children}
      <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Card({
  children,
  className = "",
  bg = t.graphite,
  tile = false,
}: {
  children: React.ReactNode;
  className?: string;
  bg?: string;
  tile?: boolean;
}) {
  return (
    <motion.div
      variants={rise as any}
      className={`px-7 py-8 md:px-8 md:py-9 ${className}`}
      style={tile ? { background: t.ink } : { background: bg, border: `1px solid ${t.steel}`, borderRadius: 12 }}
    >
      {children}
    </motion.div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      data-theme="dark"
      className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden px-6 pb-16 pt-32 md:px-12"
      style={{ background: t.ink, color: t.bone }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={PHOTOS.hero.src}
        alt={PHOTOS.hero.alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: PHOTOS.hero.position }}
      />
      {/* Warm-ink scrims: the only gradients the design system allows. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `linear-gradient(0deg, ${INK} 0%, ${INK}E6 30%, ${INK}66 65%, ${INK}4D 100%)` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden md:block"
        style={{ background: `linear-gradient(90deg, ${INK}CC 0%, ${INK}00 60%)` }}
      />
      {/* Fine measurement grid over the photo. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="relative z-10 mx-auto w-full max-w-[1200px]"
      >
        <motion.p
          variants={rise as any}
          className="font-mono text-[12px] uppercase tracking-[0.1em]"
          style={{ color: t.gold }}
        >
          {HERO.eyebrow}
        </motion.p>
        <motion.h1
          variants={rise as any}
          className="mt-6 max-w-4xl font-semibold"
          style={{ fontSize: "clamp(44px, 7vw, 96px)", lineHeight: 0.98, letterSpacing: "-0.045em" }}
        >
          {HERO.h1a}
          <br />
          <span style={{ color: t.gold }}>{HERO.h1b}</span>
        </motion.h1>
        <motion.p
          variants={rise as any}
          className="mt-8 max-w-2xl leading-[1.55]"
          style={{ color: t.mist, fontSize: "clamp(17px, 1.3vw, 19px)" }}
        >
          {HERO.body}
        </motion.p>

        <motion.div variants={rise as any} className="mt-10 flex flex-wrap items-center gap-3">
          <IntroCallButton />
          <TextLink href="/plans-and-pricing">See plans</TextLink>
        </motion.div>
        <motion.p variants={rise as any} className="mt-4 text-sm" style={{ color: t.fog }}>
          20 minutes, free, no obligation.
        </motion.p>

        <motion.div
          variants={rise as any}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3"
          style={{ borderTop: `1px solid ${t.steel}` }}
        >
          {HERO.proof.map(({ value, logo, label }, i) => (
            <div
              key={label}
              className="py-6 sm:px-6 sm:first:pl-0"
              style={{ borderRight: i < HERO.proof.length - 1 ? `1px solid ${t.steel}` : "none" }}
            >
              <div className="flex items-end" style={{ height: 40 }}>
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo.src} alt={logo.alt} style={{ height: 30, width: "auto" }} />
                ) : /\d/.test(value ?? "") ? (
                  <span className="font-mono" style={{ fontSize: 40, fontWeight: 500, lineHeight: 1 }}>
                    {value}
                  </span>
                ) : (
                  <span
                    className="font-display font-semibold"
                    style={{ fontSize: "clamp(28px, 2.6vw, 36px)", letterSpacing: "-0.03em", lineHeight: 1 }}
                  >
                    {value}
                  </span>
                )}
              </div>
              <div className="mt-3 font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── 01 The coach ──────────────────────────────────────────────────────────
function Coach() {
  return (
    <Section n="01" label="The coach" title="Kostiantyn Garbar. Coach, sports director, racer." bg={t.graphite}>
      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
        <motion.figure variants={rise as any} className="mx-auto w-full max-w-[440px] lg:mx-0">
          <div
            className="relative aspect-[4/5] overflow-hidden"
            style={{ borderRadius: 12, border: `1px solid ${t.steel}` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PHOTOS.portrait.src}
              alt={PHOTOS.portrait.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: PHOTOS.portrait.position }}
            />
          </div>
        </motion.figure>

        <div>
          <motion.ul variants={rise as any} className="flex flex-wrap gap-2">
            {ROLE_TAGS.map((tag) => (
              <li
                key={tag}
                className="px-3 py-2 font-mono text-[12px] uppercase tracking-[0.08em]"
                style={{ border: `1px solid ${t.steel}`, borderRadius: 8, color: t.mist }}
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={rise as any}
            className="mt-10 flex flex-col gap-5 text-[17px] leading-[1.6]"
            style={{ color: t.mist }}
          >
            <p>
              As co-founder and sports director of Prolog Cycling Team, a women&apos;s road team in Leipzig, I plan a
              whole squad&apos;s season: race programme, training camps and the calls on race day. Before that I founded
              NRC International Team and grew it from a multisport community into a dedicated cycling team.
            </p>
            <p>
              I still race, including the Gran Fondo World Championships and the European Championships, and I test
              every idea on myself first. By day I&apos;m a software engineer, so data is my home ground. As an
              INSCYD-certified coach, I measure what limits you before I write a single session.
            </p>
            <p>I keep my roster small on purpose. You work with me directly, from the first test to race day.</p>
          </motion.div>

          <motion.div variants={rise as any} className="mt-10">
            <TextLink href="/about-us">More about Kosta</TextLink>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

// ── 02 A coach is not an app ──────────────────────────────────────────────
function NotAnApp() {
  return (
    <Section
      n="02"
      label="Why a coach"
      title={
        <>
          A coach is not an app.
          <br />
          <span style={{ color: t.gold }}>And not a PDF.</span>
        </>
      }
      intro="Zwift and TrainingPeaks plans adapt to what you did. They can't see why. An algorithm sees a failed interval; I see five hours of sleep, a work trip or a hard group ride, and I change the week."
    >
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden md:grid-cols-2" style={TILES}>
        <Card tile>
          <h3 className="font-semibold" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>
            This is for you if
          </h3>
          <ul className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.55]" style={{ color: t.mist }}>
            {[
              "You race, or want to: road races, crits, gran fondos, long-course triathlon.",
              "You have 6–12 hours a week, a job and a life.",
              "You train with a power meter or smart trainer and want the numbers to mean something.",
            ].map((x) => (
              <li key={x} className="flex gap-3">
                <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0" style={{ color: t.fog }} />
                {x}
              </li>
            ))}
          </ul>
        </Card>
        <Card tile>
          <h3 className="font-semibold" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>
            It&apos;s not for you if
          </h3>
          <ul className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.55]" style={{ color: t.fog }}>
            {[
              "You want the cheapest generic plan on the internet.",
              "You want motivation, not structure. I'll hold you accountable; I won't chase you.",
              "You're looking for a PDF and a monthly invoice.",
            ].map((x) => (
              <li key={x} className="flex gap-3">
                <span aria-hidden className="mt-[11px] h-px w-3 shrink-0" style={{ background: t.fog }} />
                {x}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

// ── 03 Process ────────────────────────────────────────────────────────────
function Process() {
  return (
    <Section n="03" label="The process" title="Not a plan off a shelf. A system built around you." bg={t.graphite}>
      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        <motion.figure
          variants={rise as any}
          className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[560px]"
          style={{ borderRadius: 12, border: `1px solid ${t.steel}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTOS.testing.src}
            alt={PHOTOS.testing.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: PHOTOS.testing.position }}
          />
          <figcaption
            data-theme="dark"
            className="absolute inset-x-0 bottom-0 p-6 font-mono text-[12px] uppercase tracking-[0.1em]"
            style={{ color: t.bone, background: `linear-gradient(0deg, ${INK}D9 0%, ${INK}00 100%)` }}
          >
            <span className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGOS.inscyd.src} alt={LOGOS.inscyd.alt} style={{ height: 16, width: "auto" }} />
              <span>Lactate test · Leipzig</span>
            </span>
          </figcaption>
        </motion.figure>
      <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2" style={TILES}>
        {PROCESS.map(({ title, body }, i) => (
          <Card key={title} bg={t.ink} tile>
            <span className="font-mono text-[12px] tracking-[0.1em]" style={{ color: t.fog }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 font-semibold" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>
              {title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55]" style={{ color: t.mist }}>
              {body}
            </p>
          </Card>
        ))}
      </div>
      </div>
    </Section>
  );
}

// ── 04 Plans ──────────────────────────────────────────────────────────────
function Plans() {
  return (
    <Section
      n="04"
      label="Plans"
      title="Three plans. One standard."
      intro="Every plan gets the same coach and the same science. The difference is how much of my time you get, and how often we test."
    >
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden lg:grid-cols-3" style={TILES}>
        {PLANS.map((p) => (
          <Card key={p.name} tile>
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-semibold" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>
                {p.name}
              </h3>
              {p.label ? (
                <span className="font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.gold }}>
                  {p.label}
                </span>
              ) : null}
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span
                className="font-mono"
                style={{ fontSize: p.price.startsWith("€") ? 40 : 24, fontWeight: 500, lineHeight: 1 }}
              >
                {p.price}
              </span>
              <span className="font-mono text-[13px]" style={{ color: t.fog }}>
                {p.cadence}
              </span>
            </div>
            <p className="mt-6 text-[15px] leading-[1.55]" style={{ color: t.mist }}>
              {p.line}
            </p>
          </Card>
        ))}
      </div>
      <motion.div variants={rise as any} className="mt-10 flex flex-wrap items-center gap-6">
        <TextLink href="/plans-and-pricing">Compare plans</TextLink>
        <span className="text-sm" style={{ color: t.fog }}>
          3-month minimum, then monthly. All prices incl. VAT.
        </span>
      </motion.div>
    </Section>
  );
}

// ── 05 Athletes ───────────────────────────────────────────────────────────
function Athletes() {
  return (
    <Section n="05" label="Athletes" title="Real riders. Real numbers." bg={t.graphite}>
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden md:grid-cols-2" style={TILES}>
        {ATHLETES.map((a) => (
          <Card key={a.name} bg={t.ink} tile>
            <p className="font-mono" style={{ fontSize: "clamp(22px, 2.2vw, 28px)", fontWeight: 500, lineHeight: 1.2 }}>
              {a.result}
            </p>
            <blockquote className="mt-6 text-[16px] leading-[1.6]" style={{ color: t.mist }}>
              &ldquo;{a.quote}&rdquo;
            </blockquote>
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
              {a.name} · {a.discipline}
            </p>
          </Card>
        ))}
      </div>
      <motion.div variants={rise as any} className="mt-10">
        <TextLink href="/testimonials">Read their stories</TextLink>
      </motion.div>
    </Section>
  );
}

// ── 06 Team & races ───────────────────────────────────────────────────────
function TeamAndRaces() {
  return (
    <Section
      n="06"
      label="Team & races"
      title="The coach who runs a team."
      intro="Planning a women's team's season and making race-day calls is the same work I do for every athlete I coach: the right block, the right race, the right decision on the day."
    >
      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <motion.figure
          variants={rise as any}
          className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[480px]"
          style={{ borderRadius: 12, border: `1px solid ${t.steel}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTOS.racing.src}
            alt={PHOTOS.racing.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: PHOTOS.racing.position }}
          />
        </motion.figure>
        <div className="flex flex-col gap-6">
          <Card>
            <ThemedLogo name="prolog" height={56} />
            <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
              Sports Director
            </p>
            <h3 className="mt-3 font-semibold" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>
              Prolog Cycling Team
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55]" style={{ color: t.mist }}>
              Co-founder of a new women&apos;s road team in Leipzig. Race programme, camps and race-day tactics.
            </p>
          </Card>
          <Card>
            <p className="font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
              Founder
            </p>
            <h3 className="mt-3 font-semibold" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>
              NRC International Team
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55]" style={{ color: t.mist }}>
              Started as a community for triathlon, running and cycling, now a dedicated cycling team in Leipzig.
            </p>
          </Card>
        </div>
      </div>
    </Section>
  );
}

// ── 07 From the coach ─────────────────────────────────────────────────────
function FromTheCoach() {
  return (
    <Section n="07" label="From the coach" title="Start training smarter today." bg={t.graphite}>
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden md:grid-cols-3" style={TILES}>
        {RESOURCES.map((r) => (
          <motion.div key={r.href} variants={rise as any}>
            <Link
              href={r.href}
              className="group flex h-full flex-col px-7 py-8 md:px-8 md:py-9"
              style={{ background: t.ink }}
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
                {r.label}
              </span>
              <h3 className="mt-6 font-semibold" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>
                {r.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-[1.55]" style={{ color: t.mist }}>
                {r.body}
              </p>
              <ArrowRight size={18} strokeWidth={2} className="mt-8 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        ))}
      </div>
      <motion.p variants={rise as any} className="mt-10 text-[15px]" style={{ color: t.fog }}>
        Training notes, race days and team life on Instagram:{" "}
        <a
          href="https://www.instagram.com/garbar.kos/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
          style={{ color: t.bone }}
        >
          @garbar.kos
        </a>
      </motion.p>
    </Section>
  );
}

// ── Final CTA ─────────────────────────────────────────────────────────────
function FinalCta() {
  return (
    <section className="px-6 py-32 md:px-12" style={{ background: t.ink, color: t.bone }}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={container}
        className="mx-auto max-w-[1200px]"
      >
        <motion.h2
          variants={rise as any}
          className="max-w-3xl font-semibold"
          style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.0, letterSpacing: "-0.04em" }}
        >
          Ready to race your plan?
        </motion.h2>
        <motion.p
          variants={rise as any}
          className="mt-6 max-w-xl text-[17px] leading-[1.55]"
          style={{ color: t.mist }}
        >
          Tell me about your goals and your week. In 20 minutes we&apos;ll know if Ventro is the right fit.
        </motion.p>
        <motion.div variants={rise as any} className="mt-10">
          <IntroCallButton />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
function Home() {
  return (
    <>
      <Hero />
      <Coach />
      <NotAnApp />
      <Process />
      <Plans />
      <Athletes />
      <TeamAndRaces />
      <FromTheCoach />
      <FinalCta />
    </>
  );
}

export default Home;
