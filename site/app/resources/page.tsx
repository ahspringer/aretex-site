import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import ResourceLibrary from "@/components/sections/ResourceLibrary";
import ZeroShotSlickSheet from "@/components/sections/ZeroShotSlickSheet";
import SectionDivider from "@/components/ui/SectionDivider";

export const metadata = {
  title: "Aretex Labs | Resources",
  description:
    "A library of tools, articles, and other resources from the Aretex Labs team.",
};

export default function ResourcesPage() {
  return (
    <>
      <Nav />
      <main className="site-main">
        <section className="relative w-full">
          <div className="site-container pt-24 md:pt-28 pb-16">
            <p className="text-xs font-mono text-teal-500 uppercase tracking-[0.3em] mb-4">
              Resources
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[0.92] tracking-tight">
              Aretex Library
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-gray-400 leading-relaxed">
              A library of tools, articles, and other resources from the Aretex Labs
              team.
            </p>
          </div>
        </section>

        <ResourceLibrary />

        <SectionDivider />

        <ZeroShotSlickSheet />
      </main>
      <Footer />
    </>
  );
}
