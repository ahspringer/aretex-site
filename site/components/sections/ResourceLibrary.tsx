"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import Badge from "@/components/ui/Badge";
import ResourceCard from "@/components/ui/ResourceCard";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/motion";
import { withBasePath } from "@/lib/assets";
import { RESOURCE_STATUS_META, resources } from "@/lib/resources";

const optexCapabilities = [
  "Differentiable ray tracing across NumPy (CPU) and PyTorch (GPU / autograd) backends",
  "Paraxial and real-ray analysis: spot diagrams, wavefront error, PSF / MTF, Zernike decomposition",
  "Local and global optimization with operand-based merit functions",
  "Monte Carlo and parametric tolerancing for manufacturability",
  "Zemax, CODE V, and OSLO import / export, with full JSON save / load",
];

export default function ResourceLibrary() {
  const prefersReducedMotion = useReducedMotion();
  const animate = !prefersReducedMotion;

  const optex = resources.find((r) => r.slug === "optex");
  const writing = resources.filter(
    (r) => r.type === "paper" || r.type === "article",
  );

  return (
    <section id="library" className="relative w-full pb-12 lg:pb-32">
      <div className="site-container">
        <motion.div
          initial={animate ? "hidden" : "visible"}
          whileInView="visible"
          viewport={viewportOptions}
          variants={animate ? staggerContainer : {}}
          className="flex flex-col gap-20"
        >
          {/* ── Papers & Articles ── */}
          <motion.div
            variants={animate ? fadeUp : {}}
            className="flex flex-col gap-8"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
                Papers &amp; Articles
              </p>
              <p className="text-base text-gray-400 leading-relaxed">
                Technical writing from the Aretex team — design notes, applied
                research, and lessons from building precision systems.
              </p>
            </div>

            {writing.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {writing.map((resource) => (
                  <ResourceCard key={resource.slug} resource={resource} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-10 flex flex-col items-center gap-3 text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500">
                  In the works
                </span>
                <p className="text-lg font-bold text-white">
                  First papers publishing soon.
                </p>
                <p className="max-w-md text-sm text-gray-500 leading-relaxed">
                  The team is writing now. Check back shortly, or reach out through
                  the contact page if there is a topic you want us to cover.
                </p>
              </div>
            )}
          </motion.div>

          {/* ── Tools ── */}
          {optex && (
            <motion.div
              variants={animate ? fadeUp : {}}
              className="flex flex-col gap-8"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
                  Tools &amp; Software
                </p>
                <p className="text-base text-gray-400 leading-relaxed">
                  Engines and utilities built in-house at Aretex, released here as
                  they mature.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center rounded-xl border border-white/[0.06] bg-white/[0.02] p-7 md:p-10">
                {/* Copy */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
                      {optex.title}
                    </h2>
                    <Badge variant={RESOURCE_STATUS_META[optex.status].badge}>
                      {RESOURCE_STATUS_META[optex.status].label} — Coming Soon
                    </Badge>
                  </div>

                  <p className="text-base text-gray-400 leading-relaxed">
                    {optex.summary}
                  </p>

                  <ul className="flex flex-col gap-3">
                    {optexCapabilities.map((capability) => (
                      <li key={capability} className="flex gap-3">
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-teal-400"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-gray-400 leading-relaxed">
                          {capability}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {optex.tags.map((tag) => (
                      <Badge key={tag} variant="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <p className="text-xs font-mono text-gray-500 uppercase tracking-[0.18em]">
                    Documentation and access details coming soon
                  </p>
                </div>

                {/* Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-teal-600/20">
                  <Image
                    src={withBasePath("/images/ray-tracing.png")}
                    alt="Optex ray-tracing visualization"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
