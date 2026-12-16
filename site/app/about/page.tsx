import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import VisionHero from "@/components/sections/VisionHero";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata = {
  title: "Aretex Labs | About",
  description:
    "Vision and operating principles at Aretex Labs, the team building ZeroShot.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="site-main">
        <VisionHero />

        <SectionDivider />

        <section className="relative w-full" aria-labelledby="about-building-heading">
          <div className="site-container py-20 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
                What We&apos;re Building
              </p>
              <h2
                id="about-building-heading"
                className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight"
              >
                One product. Full focus.
              </h2>
              <p className="mt-6 text-base md:text-lg text-gray-400 leading-relaxed">
                Aretex Labs exists to build ZeroShot: an at-home precision
                training system that gives long-range shooters the high-quality
                repetition they can&apos;t get between range days. Every
                engineering hour we spend goes into that product.
              </p>
              <Link
                href="/zeroshot"
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-teal-600 px-6 py-3 text-sm font-semibold text-teal-400 transition hover:bg-teal-600/10"
              >
                Explore ZeroShot
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
