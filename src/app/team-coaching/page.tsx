"use client";
import { Footer, Navbar } from "@/components";
import Faq from "../faq";
import { CalendlyWidget } from "@/components/widget";

const T = {
  ink: "var(--bg)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
};

function TeamCoachingIntro() {
  return (
    <section className="px-6 pt-32 pb-8 md:px-12" style={{ background: T.ink, color: T.bone }}>
      <div className="mx-auto max-w-5xl">
        <p className="font-mono uppercase mb-4" style={{ fontSize: 10.5, letterSpacing: "0.18em", color: T.gold }}>
          ◎ Team coaching
        </p>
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
          Team Cycling{" "}
          <span style={{ color: T.gold }}>
            Coaching.
          </span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed" style={{ color: T.mist }}>
          Book a consultation to discuss team structure, coaching workflow, race strategy, and custom support plans.
        </p>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <TeamCoachingIntro />
      <CalendlyWidget />
      <Faq />
      <Footer />
    </>
  );
}
