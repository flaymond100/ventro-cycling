"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PHOTOS } from "@/config/photos";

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

const rise = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } },
};
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const AboutMe = () => (
  <section
    className="px-6 py-20 md:px-12"
    style={{ background: T.char, borderTop: `1px solid ${T.hair}` }}
  >
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      className="mx-auto max-w-5xl grid grid-cols-1 gap-12 md:grid-cols-2 items-center"
    >
      {/* Photo */}
      <motion.div
        variants={rise as any}
        className="overflow-hidden"
        style={{ border: `1px solid ${T.hair}` }}
      >
        <Image
          width={480}
          height={600}
          src={PHOTOS.teamDirector.src}
          alt={PHOTOS.teamDirector.alt}
          className="aspect-[4/5] w-full object-cover"
          style={{ objectPosition: PHOTOS.teamDirector.position }}
        />
      </motion.div>

      {/* Copy */}
      <motion.div variants={rise as any}>
        <h2
          className="font-semibold mb-1"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4vw, 56px)",
            lineHeight: 0.95,
            letterSpacing: "-0.012em",
            color: T.bone,
          }}
        >
          Kostiantyn
        </h2>
        <p
          className="font-mono uppercase mb-6"
          style={{ fontSize: 11, letterSpacing: "0.14em", color: T.dim }}
        >
          Founder &amp; Head Coach
        </p>
        <p className="text-base leading-relaxed mb-4" style={{ color: T.mist }}>
          I have more than ten years of experience in high-performance endurance sports. I help cyclists get better with coaching that is structured, based on data and fully personal.
        </p>
        <p className="text-base leading-relaxed" style={{ color: T.mist }}>
          First I want to understand what you need. Then we set your goals and fit the training to your life. We talk a lot along the way, because that&apos;s how we build trust and make real progress.
        </p>
      </motion.div>
    </motion.div>
  </section>
);
