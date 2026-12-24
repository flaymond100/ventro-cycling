import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Footer } from "@/components";
import { IntroCallButton } from "@/components/intro-call-button";
import { PHOTOS, type Photo } from "@/config/photos";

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

// ── Copy ──────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    title: "Consulting",
    body: "For teams and clubs that already have a plan or a coach, but want another pair of eyes. We look at what you have now, and I tell you honestly what I would change and why.",
    points: [
      "Season planning and race calendar",
      "Testing: what to test, when, and how to use the numbers",
      "Team set-up and training camps",
      "Race-day tactics",
    ],
  },
  {
    title: "Talks & workshops",
    body: "For clubs, team kick-offs, bike shops and companies. I explain training in simple words, and we keep enough time for your questions.",
    points: [
      "In person in and around Leipzig, or online",
      "Just a talk, or a workshop where everyone works on their own plan",
      "I adjust the examples to your group, so beginners are welcome as well",
    ],
  },
];

const TOPICS = [
  {
    title: "Why most of your training should be easy",
    body: "What easy really means, and why you stop improving if every ride is a bit too hard.",
  },
  {
    title: "How to fuel a long ride",
    body: "How many carbs you need per hour, and why you should practise it before your race.",
  },
  {
    title: "Training with a full-time job",
    body: "I'm a software engineer and I still race, so I know this one well. We look at how to plan your week when you don't have much time.",
  },
  {
    title: "How to start a race team",
    body: "What I learned from founding one team and co-founding another in Leipzig.",
  },
];

// ── Shared bits ───────────────────────────────────────────────────────────
const headline = (size: string): React.CSSProperties => ({
  fontFamily: "var(--font-display)",
  fontSize: size,
  lineHeight: 0.98,
  letterSpacing: "-0.015em",
  color: T.bone,
});

function Picture({ photo, className }: { photo: Photo; className: string }) {
  return (
    <figure
      className={`relative w-full overflow-hidden ${className}`}
      style={{ border: `1px solid ${T.hair}`, borderRadius: 12 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: photo.position }}
      />
    </figure>
  );
}

function ContactButton() {
  return (
    <Link
      href="/contact"
      className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-7 text-sm font-semibold"
      style={{ background: T.gold, color: T.ink }}
    >
      Tell me about your event or team
      <ArrowRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

// ── Sections ──────────────────────────────────────────────────────────────
function Intro() {
  return (
    <section className="px-6 pb-20 pt-32 md:px-12" style={{ background: T.ink, color: T.bone }}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div>
          <h1 className="mb-6 font-semibold" style={headline("clamp(40px, 5.5vw, 72px)")}>
            Consulting <span style={{ color: T.gold }}>&amp; Talks.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed" style={{ color: T.mist }}>
            I&apos;m a cycling coach and the sports director of a women&apos;s road team in Leipzig. If your team or club
            needs advice, or you are looking for a speaker, let&apos;s talk.
          </p>
          <div className="mt-8">
            <ContactButton />
          </div>
        </div>
        <Picture photo={PHOTOS.teamBriefing} className="aspect-[4/3] lg:aspect-[4/5]" />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-24" style={{ background: T.char, color: T.bone }}>
      <div
        className="mx-auto grid max-w-5xl grid-cols-1 gap-px overflow-hidden md:grid-cols-2"
        style={{ background: T.hair, border: `1px solid ${T.hair}`, borderRadius: 12 }}
      >
        {SERVICES.map(({ title, body, points }) => (
          <div key={title} className="px-7 py-9 md:px-9 md:py-11" style={{ background: T.ink }}>
            <h2 className="font-semibold" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
              {title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6]" style={{ color: T.mist }}>
              {body}
            </p>
            <ul className="mt-7 flex flex-col gap-4 text-[16px] leading-[1.5]" style={{ color: T.mist }}>
              {points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check size={16} strokeWidth={2.5} className="mt-1 shrink-0" style={{ color: T.bone }} aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Topics() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28" style={{ background: T.ink, color: T.bone }}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="mb-8 font-semibold" style={headline("clamp(32px, 4vw, 48px)")}>
            What I can <span style={{ color: T.gold }}>talk about.</span>
          </h2>
          <Picture photo={PHOTOS.letsRace} className="aspect-[4/3]" />
        </div>
        <div>
          <ul style={{ borderTop: `1px solid ${T.hair}` }}>
            {TOPICS.map(({ title, body }) => (
              <li key={title} className="py-6" style={{ borderBottom: `1px solid ${T.hair}` }}>
                <h3 className="text-[20px] font-semibold" style={{ letterSpacing: "-0.02em" }}>
                  {title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6]" style={{ color: T.mist }}>
                  {body}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[16px] leading-[1.6]" style={{ color: T.mist }}>
            Do you have another topic in mind? Just let me know.
          </p>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-24" style={{ background: T.char, color: T.bone }}>
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-3xl font-semibold" style={headline("clamp(32px, 4.5vw, 56px)")}>
          What do you have <span style={{ color: T.gold }}>in mind?</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: T.mist }}>
          Just tell me who it&apos;s for, what you need and roughly when. If it&apos;s easier to talk, book a free call and we will go through it together.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ContactButton />
          <IntroCallButton label="Book a free call" variant="secondary" />
        </div>
      </div>
    </section>
  );
}

export default function ConsultingAndTalksPage() {
  return (
    <>
      <Intro />
      <Services />
      <Topics />
      <Cta />
      <Footer />
    </>
  );
}
