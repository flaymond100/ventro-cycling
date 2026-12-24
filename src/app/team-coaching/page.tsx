"use client";
import { Footer } from "@/components";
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
          Let&apos;s talk about your team: the structure, how the coaching would work, race strategy and what support you need. Just book a consultation and we will go through it.
        </p>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <TeamCoachingIntro />
      <CalendlyWidget />
      <Faq />
      <Footer />
    </>
  );
}
