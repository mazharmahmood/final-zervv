import { useSeo } from "@/lib/seo";
import { PROJECTS } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ProjectCard } from "@/components/Cards";
import { WorkShowreel } from "@/components/WorkShowreel";

export default function Work() {
  useSeo("Our Work — Project Showcases", "Explore ZERVV's social media marketing, GoHighLevel, advertising creative, website, and support project showcases.");

  return (
    <>
      {/* The showreel opens the page: SEE → OUR → PORTFOLIO around the mark */}
      <WorkShowreel />

      {/* handoff: a lit stage edge, not a grey wash between dark and light */}
      <div className="relative h-12 overflow-hidden bg-ink sm:h-16" aria-hidden="true">
        <div
          className="absolute inset-x-0 bottom-0 h-full"
          style={{ background: "radial-gradient(130% 100% at 50% 148%, rgba(31,230,7,0.4), rgba(31,230,7,0.08) 46%, transparent 72%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-volt to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-volt/40 to-transparent blur-[3px]" />
      </div>

      <section id="selected-work" className="bg-white pb-20 pt-10 sm:pb-28 sm:pt-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-12">
            <h2 className="font-display text-[2rem] leading-[1.06] text-ink sm:text-[2.7rem] lg:text-[3.1rem]">
              Work
            </h2>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <ProjectCard
                key={p.slug}
                p={p}
                className="animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both]"
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection title={"Your project\ncould be *next.*"} />
    </>
  );
}
