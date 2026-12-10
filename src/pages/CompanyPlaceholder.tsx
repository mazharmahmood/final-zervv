import { ArrowUpRight } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { useSeo } from "@/lib/seo";

export function BlogPage() {
  useSeo("ZERVV Blog", "Insights on digital marketing, web design, AI and business growth from ZERVV.");
  return (
    <section className="grain flex min-h-[100svh] items-center overflow-hidden bg-deep text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-32 sm:px-8 lg:px-10">
        <Eyebrow light>ZERVV Insights</Eyebrow>
        <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.98]">The ZERVV Blog</h1>
        <p className="mt-6 max-w-xl text-lg text-aqua/75">Our latest marketing, AI and growth insights are coming soon.</p>
        <Button to="/contact" variant="volt" className="mt-8">Talk to ZERVV <ArrowUpRight size={16} /></Button>
      </div>
    </section>
  );
}

export function CareersPage() {
  useSeo("Careers at ZERVV", "Explore opportunities to build smarter strategies and meaningful careers with ZERVV.");
  return (
    <section className="grain flex min-h-[100svh] items-center overflow-hidden bg-deep text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-32 sm:px-8 lg:px-10">
        <Eyebrow light>Join ZERVV</Eyebrow>
        <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.98]">Careers</h1>
        <p className="mt-6 max-w-xl text-lg text-aqua/75">Open roles and career opportunities will be published here soon.</p>
        <Button to="/contact" variant="volt" className="mt-8">Get in touch <ArrowUpRight size={16} /></Button>
      </div>
    </section>
  );
}
