"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import Marquee from "react-fast-marquee";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ThemedLogo } from "@/components/themed-logo";
import { IntroCallButton } from "@/components/intro-call-button";
import { PHOTOS, type Photo } from "@/config/photos";
import { ATHLETES } from "@/config/athletes";
import { APPS } from "@/config/apps";
import { PlanCards } from "./prices";

/**
 * Ventro homepage.
 * Storyline modelled on the Science to Sport analysis (8 Dec 2026): lead with
 * the coach, prove him with names and numbers, then show the plans.
 * Design system: light by default with a night mode, one gold accent per
 * screen, Outfit display, DM Sans body, JetBrains Mono for numbers and labels.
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

// Fine measurement grid, used over the hero photo and the closing panel.
const GRID: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
  backgroundSize: "64px 64px",
};

// ── Copy ──────────────────────────────────────────────────────────────────
const LOGOS = {
  inscyd: { src: "/image/logos/inscyd-white.webp", alt: "INSCYD" },
  prolog: { src: "/image/logos/prolog-horizontal-white.svg", alt: "Prolog Audare Cycling Team" },
};

const HERO = {
  eyebrow: "1:1 road cycling coaching · Leipzig & online",
  h1a: "Apps adapt to your numbers.",
  h1b: "Ventro adapts to you.",
  body:
    "Personal coaching from a sports director. A plan built around your life, adjusted based on the feedback. Only real person-to-person communication and training process.",
  proof: [
    { value: "50+", label: "Athletes coached since 2022" },
    { value: "Sports Director", label: "Prolog Cycling Team" },
    { logo: LOGOS.inscyd, label: "Certified coach" },
  ] as { value?: string; logo?: { src: string; alt: string }; label: string }[],
};

// Disciplines and tools, scrolling under the hero (rendered uppercase).
const TICKER = [
  "Road Racing",
  "Crits",
  "Gran Fondos",
  "Long-Course Triathlon",
  "Zwift Racing",
  "INSCYD Testing",
  "TrainingPeaks",
  "Leipzig & Online",
];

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
    title: "INSCYD testing",
    body: "VO2max, VLamax, FatMax and your real threshold: remote power test or lactate test in Leipzig.",
    href: "/inscyd-remote-performance-test",
  },
];

// ── Motion ────────────────────────────────────────────────────────────────
// Expo-out: fast start, long soft landing.
const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
// Fade and rise 16 px.
const rise: Variants = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } },
};
// Headline lines slide up from behind a mask.
const lineUp: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

// Joined tiles: cells separated by 1 px hairlines inside one bordered box.
const TILES: React.CSSProperties = {
  background: "var(--line)",
  border: "1px solid var(--line)",
  borderRadius: 12,
};

// ── Shared bits ───────────────────────────────────────────────────────────
function Eyebrow({ n, label }: { n: string; label: string }) {
  return (
    <motion.p
      variants={rise}
      className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em]"
      style={{ color: t.fog }}
    >
      <span>{n}</span>
      <span aria-hidden className="h-px w-8" style={{ background: t.steel }} />
      <span>{label}</span>
    </motion.p>
  );
}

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
        <motion.h2
          variants={rise}
          className="mt-5 max-w-3xl font-semibold"
          style={{ fontSize: "clamp(32px, 4.2vw, 52px)", lineHeight: 1.04, letterSpacing: "-0.012em" }}
        >
          {typeof title === "string" ? <AccentTitle text={title} /> : title}
        </motion.h2>
        {intro ? (
          <motion.p
            variants={rise}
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
      className="group inline-flex h-12 items-center gap-2 rounded-lg px-7 text-sm font-medium transition-colors hover:bg-[var(--surface)]"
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
      variants={rise}
      className={`relative px-7 py-8 md:px-8 md:py-9 ${className}`}
      style={tile ? { background: t.ink } : { background: bg, border: `1px solid ${t.steel}`, borderRadius: 12 }}
    >
      {children}
    </motion.div>
  );
}

// Photo in a 12 px frame that settles from a slight zoom as it scrolls in.
function Figure({
  photo,
  className = "",
  children,
}: {
  photo: Photo;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.figure
      variants={rise}
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: 12, border: `1px solid ${t.steel}` }}
    >
      <motion.img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: photo.position }}
      />
      {children}
    </motion.figure>
  );
}

// Mono caption on a warm-ink fade at the bottom of a photo.
function PhotoCaption({ logo, children }: { logo?: { src: string; alt: string }; children: React.ReactNode }) {
  return (
    <figcaption
      data-theme="dark"
      className="absolute inset-x-0 bottom-0 p-6 font-mono text-[12px] uppercase tracking-[0.1em]"
      style={{ color: t.bone, background: `linear-gradient(0deg, ${INK}D9 0%, ${INK}00 100%)` }}
    >
      <span className="flex items-center gap-3">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo.src} alt={logo.alt} style={{ height: 16, width: "auto" }} />
        ) : null}
        <span>{children}</span>
      </span>
    </figcaption>
  );
}

// Counts the number in a value like "50+" up from zero when it scrolls into view.
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    const el = ref.current;
    if (!m || !el || !inView || reduce) return;
    const controls = animate(0, Number(m[2]), {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = `${m[1]}${Math.round(v)}${m[3]}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{value}</span>;
}

// ── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  const reduce = useReducedMotion();
  // Slow parallax: over the first 900 px of scroll the photo drifts and zooms a little.
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], ["0%", "6%"], { clamp: true });
  const scale = useTransform(scrollY, [0, 900], [1.04, 1.14], { clamp: true });

  return (
    <section
      data-theme="dark"
      className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden px-6 pb-12 pt-[56vw] md:px-12 md:pb-16 md:pt-32"
      style={{ background: INK, color: t.bone }}
    >
      {/* Portrait crop on phones, wide crop from md (768 px) up. On phones the photo sits at
          the top at its own height and fades into ink, so the headline starts below the faces. */}
      <picture>
        <source media="(max-width: 767px)" srcSet={PHOTOS.heroMobile.src} />
        <motion.img
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          fetchPriority="high"
          className="absolute inset-x-0 top-0 h-auto w-full md:h-full md:object-cover md:object-[92%_30%] lg:object-[75%_30%]"
          style={reduce ? undefined : { y, scale }}
        />
      </picture>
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
      <div aria-hidden className="absolute inset-0" style={GRID} />

      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="relative z-10 mx-auto w-full max-w-[1200px]"
      >
        <h1
          className="mt-6 max-w-5xl font-semibold"
          style={{ fontSize: "clamp(44px, 7vw, 96px)", lineHeight: 0.98, letterSpacing: "-0.015em" }}
        >
          {[HERO.h1a, HERO.h1b].map((line, i) => (
            // Padding keeps descenders inside the mask.
            <span key={line} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <motion.span variants={lineUp} className="block" style={i ? { color: t.gold } : undefined}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          variants={rise}
          className="mt-8 max-w-2xl leading-[1.55]"
          style={{ color: t.mist, fontSize: "clamp(17px, 1.3vw, 19px)" }}
        >
          {HERO.body}
        </motion.p>

        <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-3">
          <IntroCallButton />
          <TextLink href="/plans-and-pricing">See plans</TextLink>
        </motion.div>
        <motion.p variants={rise} className="mt-4 text-sm" style={{ color: t.fog }}>
          20 minutes, free, no obligation.
        </motion.p>

        {/* Proof strip: frosted panel over the photo. */}
        <motion.div
          variants={rise}
          className="mt-14 grid grid-cols-1 overflow-hidden rounded-xl border border-white/10 sm:grid-cols-3"
          style={{
            background: "rgba(18,17,14,0.45)",
            backdropFilter: "blur(14px) saturate(140%)",
            WebkitBackdropFilter: "blur(14px) saturate(140%)",
          }}
        >
          {HERO.proof.map(({ value, logo, label }) => (
            <div
              key={label}
              className="border-b border-white/10 px-6 py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <div className="flex items-end" style={{ height: 40 }}>
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo.src} alt={logo.alt} style={{ height: 30, width: "auto" }} />
                ) : /\d/.test(value ?? "") ? (
                  <span className="font-mono tabular-nums" style={{ fontSize: 40, fontWeight: 500, lineHeight: 1 }}>
                    <CountUp value={value ?? ""} />
                  </span>
                ) : (
                  <span
                    className="font-display font-semibold"
                    style={{ fontSize: "clamp(28px, 2.6vw, 36px)", letterSpacing: "-0.02em", lineHeight: 1 }}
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

// ── Ticker ────────────────────────────────────────────────────────────────
function Ticker() {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden
      className="py-5"
      style={{ background: t.ink, color: t.fog, borderBottom: `1px solid ${t.steel}` }}
    >
      <Marquee autoFill speed={36} gradient={false} play={!reduce} pauseOnHover>
        {TICKER.map((item) => (
          <span key={item} className="flex items-center font-mono text-[12px] uppercase tracking-[0.18em]">
            <span className="px-6">{item}</span>
            <span className="h-1 w-1 rounded-full" style={{ background: t.steel }} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

// ── 01 The coach ──────────────────────────────────────────────────────────
function Coach() {
  return (
    <Section n="01" label="The coach" title="Kostiantyn Garbar. Perfomance coach, sports director." bg={t.graphite}>
      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Figure photo={PHOTOS.teamDirector} className="mx-auto aspect-[4/5] w-full max-w-[440px] lg:mx-0" />

        <div>
          <motion.ul variants={rise} className="flex flex-wrap gap-2">
            {ROLE_TAGS.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] md:px-3 md:py-2 md:text-[12px]"
                style={{ border: `1px solid ${t.steel}`, borderRadius: 8, color: t.mist, background: t.ink }}
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={rise}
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
              INSCYD-certified coach, I can perform lactate testing, interpreter results and apply it in practice.
            </p>
            <p>I keep my roster small on purpose. You work with me directly, from the first test to race day.</p>
          </motion.div>

          <motion.div variants={rise} className="mt-10">
            <TextLink href="/about-us">More about Kostiantyn</TextLink>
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
          <span style={{ color: t.gold }}>A real coach,</span> <br/> not another AI app.
        </>
      }
      intro="Zwift and TrainingPeaks plans adapt to what you did, but they don't see the bigger picture. AI apps are using basic algorithms to give you what the model was trained for. A real coaching requires multidimensional analysis of the athelte, lifestyle and goals."
    >
      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden md:grid-cols-2" style={TILES}>
        <Card tile>
          <h3 className="font-semibold" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>
            This is for you if
          </h3>
          <ul className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.55]" style={{ color: t.mist }}>
            {[
              "You race, or want to: road races, crits, gran fondos, long-course triathlon.",
              "You have 6–15 hours a week, a job and a life.",
              "You train with a power meter or smart trainer and want the numbers to mean something.",
              "You want to have a support from the real coach."
            ].map((x) => (
              <li key={x} className="flex gap-3">
                <span
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ background: t.graphite, color: t.bone }}
                >
                  <Check size={12} strokeWidth={2.5} />
                </span>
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
              "You're looking for unrealistic results",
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
    <Section n="03" label="The process" title="The whole training system is built around you." bg={t.graphite}>
      {/* Testing on the bike and in the pool. */}
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Figure photo={PHOTOS.testing} className="aspect-[4/3]">
          <PhotoCaption logo={LOGOS.inscyd}>Lactate test · Leipzig</PhotoCaption>
        </Figure>
        <Figure photo={PHOTOS.swimTesting} className="aspect-[4/3]">
          <PhotoCaption logo={LOGOS.inscyd}>Lactate test · Swimming</PhotoCaption>
        </Figure>
      </div>
      <div className="mt-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4" style={TILES}>
          {PROCESS.map(({ title, body }, i) => (
            <Card key={title} tile>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[12px] tracking-[0.1em]" style={{ color: t.fog }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* Progress rail: fills to this step's position in the cycle. */}
                <span aria-hidden className="relative h-px flex-1" style={{ background: t.steel }}>
                  <span
                    className="absolute inset-y-0 left-0"
                    style={{ width: `${((i + 1) / PROCESS.length) * 100}%`, background: t.bone }}
                  />
                </span>
              </div>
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

// ── Works with ────────────────────────────────────────────────────────────
// Logo wall of the apps and devices athletes already use. Monochrome until
// hover, so a dozen brand colours don't fight the single gold accent.
function WorksWith() {
  return (
    <section
      className="px-6 py-20 md:px-12 md:py-24"
      style={{ background: t.ink, color: t.bone, borderTop: `1px solid ${t.steel}` }}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.4fr]"
      >
        <div>
          <motion.h2
            variants={rise}
            className="font-semibold"
            style={{ fontSize: "clamp(28px, 3.2vw, 40px)", lineHeight: 1.08, letterSpacing: "-0.012em" }}
          >
            <AccentTitle text="Your Apps, Your Devices. One Coach." />
          </motion.h2>
          <motion.p
            variants={rise}
            className="mt-5 max-w-md text-[16px] leading-[1.65] md:text-[17px]"
            style={{ color: t.mist }}
          >
            Sessions are delivered in TrainingPeaks and sync to your bike computer or indoor-training app. Your rides,
            sleep and recovery data come back to me from whatever you already use.
          </motion.p>
        </div>

        <motion.ul variants={container} className="grid grid-cols-4 gap-4 sm:grid-cols-6 md:gap-5" aria-label="Works with">
          {APPS.map(({ slug, name }) => (
            <motion.li key={slug} variants={rise} className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/image/apps/${slug}.webp`}
                alt={name}
                loading="lazy"
                width={64}
                height={64}
                className="h-14 w-14 rounded-[22%] opacity-70 grayscale transition duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0 md:h-16 md:w-16"
                style={{ border: `1px solid ${t.steel}` }}
              />
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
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
      {/* Same full cards as /plans-and-pricing, from one source. */}
      <PlanCards className="mt-14" />
      <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-6">
        <TextLink href="/plans-and-pricing">Compare plans</TextLink>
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
          <Card key={a.name} tile className="flex flex-col">
            <p
              className="font-mono tabular-nums"
              style={{ fontSize: "clamp(22px, 2.2vw, 28px)", fontWeight: 500, lineHeight: 1.25 }}
            >
              {a.result}
            </p>
            <blockquote className="mt-6 flex-1 text-[16px] leading-[1.6]" style={{ color: t.mist }}>
              &ldquo;{a.quote}&rdquo;
            </blockquote>
            <p className="mt-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
              <span
                aria-hidden
                className="inline-flex h-7 w-7 items-center justify-center rounded-full font-display text-[12px] font-semibold normal-case tracking-normal"
                style={{ background: t.graphite, color: t.bone }}
              >
                {a.name.charAt(0)}
              </span>
              {a.name} · {a.discipline}
            </p>
          </Card>
        ))}
      </div>
      <motion.div variants={rise} className="mt-10">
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
        <Figure photo={PHOTOS.teamKickoff} className="aspect-[4/3] lg:aspect-auto lg:min-h-[480px]" />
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
            {/* Same 56 px slot as the Prolog logo; the heavier NRC mark sits a little smaller. */}
            <div className="flex items-end" style={{ height: 56 }}>
              <ThemedLogo name="nrc" height={44} />
            </div>
            <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: t.fog }}>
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
          <motion.div key={r.href} variants={rise}>
            <Link
              href={r.href}
              className="group flex h-full flex-col bg-[var(--bg)] px-7 py-8 transition-colors duration-300 hover:bg-[var(--surface)] md:px-8 md:py-9"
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
              <span
                className="mt-8 inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1 group-hover:border-[var(--fg)]"
                style={{ border: `1px solid ${t.steel}` }}
              >
                <ArrowRight size={16} strokeWidth={2} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
      <motion.p variants={rise} className="mt-10 text-[15px]" style={{ color: t.fog }}>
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
// Rendered by page.tsx after the FAQ, so the page ends on the call to action.
export function FinalCta() {
  return (
    <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: t.ink }}>
      <MotionConfig reducedMotion="user">
        <motion.div
          data-theme="dark"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={container}
          className="relative mx-auto max-w-[1200px] overflow-hidden rounded-xl px-8 py-16 md:px-16 md:py-24"
          style={{ background: INK, color: t.bone }}
        >
          <div aria-hidden className="absolute inset-0" style={GRID} />
          <div className="relative">
            <motion.h2
              variants={rise}
              className="mt-5 max-w-3xl font-semibold"
              style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.0, letterSpacing: "-0.015em" }}
            >
              Ready to race your plan?
            </motion.h2>
            <motion.p
              variants={rise}
              className="mt-6 max-w-xl text-[17px] leading-[1.55]"
              style={{ color: t.mist }}
            >
              Tell me about your goals and your week. In 20 minutes we&apos;ll know if Ventro is the right fit.
            </motion.p>
            <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-4">
              <IntroCallButton />
              <span className="text-sm" style={{ color: t.fog }}>
                20 minutes, free, no obligation.
              </span>
            </motion.div>
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Ticker />
      <Coach />
      <NotAnApp />
      <Process />
      <WorksWith />
      <Plans />
      <Athletes />
      <TeamAndRaces />
      <FromTheCoach />
    </MotionConfig>
  );
}

export default Home;
