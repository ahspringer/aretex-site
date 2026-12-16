import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import ZeroShotEngineering from "@/components/sections/ZeroShotEngineering";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata = {
  title: "Aretex Labs | ZeroShot",
  description:
    "Aretex Labs is building ZeroShot, an at-home precision training system for long-range shooters. No range. No ammo. No compromise.",
};

export default function Home() {
  return (
    <>
      <Nav />
      <main className="site-main">
        <Hero />
        <HowItWorks />
        <SectionDivider />
        <ZeroShotEngineering />
        <SectionDivider />

        <section className="relative w-full" aria-labelledby="mission-heading">
          <div className="site-container py-20 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
                Aretex Labs
              </p>
              <h2
                id="mission-heading"
                className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight"
              >
                Elevate the human. Don&apos;t replace them.
              </h2>
              <p className="mt-6 text-base md:text-lg text-gray-400 leading-relaxed">
                We believe every person carries elite potential. ZeroShot is how
                we help shooters reach it: more quality reps, less friction, and
                feedback that makes every session count.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md border border-teal-600 px-6 py-3 text-sm font-semibold text-teal-400 transition hover:bg-teal-600/10"
                >
                  Our Vision
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/zeroshot"
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-gray-300 transition hover:text-white"
                >
                  More on ZeroShot
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
