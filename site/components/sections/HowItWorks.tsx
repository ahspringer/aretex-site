"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/motion";

const steps = [
  {
    number: "01",
    title: "Mount",
    detail: "Attach ZeroShot to your existing scope. No modifications to your rifle or optic.",
  },
  {
    number: "02",
    title: "Calibrate",
    detail: "Align the system to your rifle, load, and optic profile.",
  },
  {
    number: "03",
    title: "Train",
    detail: "Run high-frequency reps through your own glass with structured feedback.",
  },
  {
    number: "04",
    title: "Improve",
    detail: "Review trends and close skill gaps between range days.",
  },
];

export default function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const animate = !prefersReducedMotion;

  return (
    <SectionWrapper id="how-it-works">
      <motion.div
        initial={animate ? "hidden" : "visible"}
        whileInView="visible"
        viewport={viewportOptions}
        variants={animate ? staggerContainer : {}}
        className="flex flex-col gap-12"
      >
        <motion.div variants={animate ? fadeUp : {}} className="max-w-2xl">
          <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
            Your rifle. Your optic. Your living room.
          </h2>
          <p className="mt-6 text-base md:text-lg text-gray-400 leading-relaxed">
            ZeroShot turns the setup you already own into a precision training
            system, so you can build skill on your schedule instead of the
            range&apos;s.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={animate ? fadeUp : {}}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-teal-600/20 hover:bg-white/[0.04] transition-all duration-200"
            >
              <span className="text-2xl font-extrabold font-mono text-teal-600/50 leading-none">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">{step.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
