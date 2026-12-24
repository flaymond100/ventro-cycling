"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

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

export const FAQS = [
  {
    title: "Why not Zwift or a TrainingPeaks plan?",
    desc: "Those plans are written for an average rider. I adjust yours every week to your fatigue, schedule and test data. If you get sick or travel, your plan changes. A PDF can't do that.",
  },
  {
    title: "Can I do the INSCYD test outside Leipzig?",
    desc: "Yes. You can do the INSCYD PPD test (€179) remotely on your own power meter or smart trainer. Only the lactate test (€299) is in Leipzig.",
  },
  {
    title: "Do you coach triathlon?",
    desc: "Yes. Road cycling is my main focus, but triathlon and running are included in Performance and PRO as well.",
  },
  {
    title: "Are your training plans suitable for beginner cyclists?",
    desc: "Beginners are welcome, if you really want to train with structure and data. You need a power meter or smart trainer, and you need to follow the plan consistently. Then we build a solid base first and go step by step. If you want something casual or a generic plan, I'm probably not the right coach for you.",
  },
  {
    title: "I want to race at a high level, can your coaching help me get there?",
    desc: "Yes, for sure. I work with competitive cyclists who want podiums, race wins or a higher category. You get structured periodisation, detailed data analysis and race-specific training blocks before your main events.",
  },
  {
    title: "How do you track performance progress for serious athletes?",
    desc: "I look at your power curve, training load (CTL/ATL), fatigue and FTP. Then I adjust your workouts, so you are in your best shape at the right time and don't overtrain.",
  },
  {
    title: "How often are the training plans updated?",
    desc: "Every week. I look at your progress, feedback and data, and check that the training still fits your goals. If your form or your schedule changes, the plan changes as well.",
  },
  {
    title: "How long does it take to see improvements in cycling performance?",
    desc: "Many cyclists feel a difference in endurance, power or speed in the first 3–4 weeks. Bigger results usually need 2–3 months of consistent training.",
  },
  {
    title: "What makes your cycling coaching different?",
    desc: "It's personal and based on data. I build your plan around your power or heart rate zones, your goals, the time you have and your races. It's made for you, so it won't look like someone else's plan.",
  },
  {
    title: "How do I know if I'm ready for a more advanced plan?",
    desc: "If you ride regularly and have a clear goal, like a power number or a race, you are probably ready. I can check your data and make the plan hard enough for you, but not too hard.",
  },
  {
    title: "Can I switch goals during the training period?",
    desc: "Yes. If your goal changes, for example from a gran fondo to criterium racing, I adjust your plan. That's a normal part of coaching.",
  },
  {
    title: "What equipment do I need for your cycling plans?",
    desc: "At minimum, a road bike and a cycling computer. I really recommend a power meter or heart rate monitor as well, because then we can train and analyse more precisely. If you are not sure what to buy, I can help you find the right setup for your goals and budget.",
  },
  {
    title: "What if I miss a ride or need to change my schedule?",
    desc: "All good, life happens. Just tell me, and I will adjust your plan to the time you have. You stay on track without extra stress.",
  },
  {
    title: "Do I need a specific fitness level to start?",
    desc: "You don't need to be fast yet, but you need to be serious about it. I work best with amateur racers and long-course athletes who train with power or heart rate and want real structure. Your current numbers only show us where to start. It's more important that you want to train with data.",
  },
];

// ── Motion ────────────────────────────────────────────────────────────────
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const rise = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } },
};

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      className="px-6 py-28 md:px-12"
      style={{ background: T.ink }}
    >
      <div className="mx-auto max-w-4xl">
        {/* Headline */}
        <h2
          className="font-semibold mb-14"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 64px)",
            lineHeight: 0.92,
            letterSpacing: "-0.012em",
            color: T.bone,
          }}
        >
          Common{" "}
          <span
            className="inline-block"
            style={{ color: T.gold }}
          >
            questions.
          </span>
        </h2>

        {/* Accordion list */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={container}
          className="flex flex-col"
          style={{ borderTop: `1px solid ${T.hair}` }}
        >
          {FAQS.map(({ title, desc }, idx) => {
            const isOpen = open === idx;
            const code = `Q·${String(idx + 1).padStart(2, "0")}`;
            return (
              <motion.div
                key={idx}
                variants={rise as any}
                style={{ borderBottom: `1px solid ${T.hair}` }}
              >
                <button
                  className="flex w-full items-start gap-4 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  {/* Mono Q code */}
                  <span
                    className="font-mono shrink-0 mt-0.5"
                    style={{ fontSize: 11, letterSpacing: "0.14em", color: T.gold }}
                  >
                    {code}
                  </span>
                  {/* Question */}
                  <span
                    className="flex-1 font-semibold text-base md:text-lg"
                    style={{ color: T.bone }}
                  >
                    {title}
                  </span>
                  {/* Chevron */}
                  <ChevronDown
                    size={18}
                    className="shrink-0 mt-1 transition-transform duration-300"
                    style={{
                      color: T.dim,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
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
                      <p
                        className="pb-5 pl-10 text-base leading-relaxed"
                        style={{ color: T.mist }}
                      >
                        {desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Faq;
