"use client";
import { Footer, Navbar } from "@/components";
import { CalendlyWidget } from "@/components/widget";
import { INTRO_CALL_URL } from "@/config/pricing";

const T = {
  ink: "var(--bg)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
  dim: "var(--muted)",
  hair: "var(--line)",
};

const EXPECT = [
  { k: "20 min", v: "Video call, free and with no obligation" },
  { k: "Your goals", v: "Events, current fitness and the time you have to train" },
  { k: "Next steps", v: "Which coaching option fits, and how we would start" },
];

function BookCallIntro() {
  return (
    <section className="px-6 pt-32 pb-8 md:px-12" style={{ background: T.ink, color: T.bone }}>
      <div className="mx-auto max-w-5xl">
        <h1
          className="font-semibold mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 5.5vw, 72px)",
            lineHeight: 0.92,
            letterSpacing: "-0.015em",
            color: T.bone,
          }}
        >
          Book a Free <span style={{ color: T.gold }}>Intro Call.</span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed" style={{ color: T.mist }}>
          Pick a time that suits you. We&apos;ll talk through where you are now, where you want to be, and whether
          coaching with Ventro is the right fit.
        </p>

        <dl className="mt-10 grid gap-px sm:grid-cols-3" style={{ background: T.hair, border: `1px solid ${T.hair}` }}>
          {EXPECT.map(({ k, v }) => (
            <div key={k} className="p-5" style={{ background: T.ink }}>
              <dt className="font-mono uppercase mb-2" style={{ fontSize: 10.5, letterSpacing: "0.14em", color: T.gold }}>
                {k}
              </dt>
              <dd className="text-sm leading-relaxed" style={{ color: T.mist }}>
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function BookCallPage() {
  return (
    <>
      <Navbar />
      <BookCallIntro />
      <section className="px-6 pb-20 md:px-12" style={{ background: T.ink }}>
        <div className="mx-auto max-w-5xl">
          <CalendlyWidget />
          <p className="mt-4 text-sm" style={{ color: T.dim }}>
            Calendar not loading?{" "}
            <a
              href={INTRO_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
              style={{ color: T.bone }}
            >
              Open it on Calendly
            </a>
            .
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
