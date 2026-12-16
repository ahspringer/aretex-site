"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Crosshair, Wrench, Eye } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/motion";

const domains = [
  {
    icon: Crosshair,
    title: "Ballistics & Physics Simulation",
    description:
      "A high-fidelity ballistic solver with G7 drag modeling and full environmental effects. Every shot is computed from your actual load and conditions, not approximated.",
  },
  {
    icon: Eye,
    title: "Optics & Sight Picture",
    description:
      "ZeroShot works through your own optic. We engineer the display and optical path so the sight picture you train with is the sight picture you shoot with.",
  },
  {
    icon: Cpu,
    title: "Embedded Sensing & Firmware",
    description:
      "Precision sensors and real-time firmware track aim, stability, and trigger timing, closing the loop between what the shooter does and what the system sees.",
  },
  {
    icon: Wrench,
    title: "Hardware Built to Be Used",
    description:
      "A rugged attachment designed to mount without modifications, survive real handling, and be manufactured at scale from day one.",
  },
];

export default function ZeroShotEngineering() {
  const prefersReducedMotion = useReducedMotion();
  const animate = !prefersReducedMotion;

  return (
    <SectionWrapper id="technology">
      <motion.div
        initial={animate ? "hidden" : "visible"}
        whileInView="visible"
        viewport={viewportOptions}
        variants={animate ? staggerContainer : {}}
        className="flex flex-col gap-14"
      >
        <motion.div
          variants={animate ? fadeUp : {}}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
            The Technology
          </p>
          <h2
            id="technology-heading"
            className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight"
          >
            The engineering behind ZeroShot.
          </h2>
          <p className="mt-6 text-base md:text-lg text-gray-400 leading-relaxed">
            Realistic training takes precision at every layer. Our team designs
            the physics, optics, electronics, and hardware in-house, so every
            part of ZeroShot is built to work together.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={animate ? "hidden" : "visible"}
          whileInView="visible"
          viewport={viewportOptions}
          variants={
            animate
              ? {
                  hidden: {},
                  visible: {
                    transition: { delayChildren: 0.1, staggerChildren: 0.12 },
                  },
                }
              : {}
          }
        >
          {domains.map((domain) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domain.title}
                variants={animate ? fadeUp : {}}
                className="flex flex-col gap-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-7 hover:border-teal-600/20 hover:bg-white/[0.04] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-md border border-teal-600/20 bg-teal-600/5 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-teal-400" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-white leading-snug">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {domain.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
