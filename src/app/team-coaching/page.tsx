"use client";
import { Footer, Navbar } from "@/components";
import Faq from "../faq";
import { CalendlyWidget } from "@/components/widget";
import { PHOTOS } from "@/config/photos";

const T = {
  ink: "var(--bg)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
  hair: "var(--line)",
};

function TeamCoachingIntro() {
  return (
    <section className="px-6 pt-32 pb-8 md:px-12" style={{ background: T.ink, color: T.bone }}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div>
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
            Team Coaching{" "}
            <span style={{ color: T.gold }}>
              &amp; Consulting.
            </span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed" style={{ color: T.mist }}>
            Book a consultation to discuss team structure, coaching workflow, race strategy, and custom support plans.
          </p>
        </div>
        <figure
          className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[4/5]"
          style={{ border: `1px solid ${T.hair}`, borderRadius: 12 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTOS.teamBriefing.src}
            alt={PHOTOS.teamBriefing.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: PHOTOS.teamBriefing.position }}
          />
        </figure>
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
