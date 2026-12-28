import { useSeo } from "@/lib/seo";
import { PROJECTS } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ProjectCard } from "@/components/Cards";

export default function Work() {
  useSeo("Our Work — Project Showcases", "Explore ZERVV's social media marketing, GoHighLevel, advertising creative, website and support project showcases.");

  return (
    <>
      <section id="selected-work" className="bg-white pb-20 pt-28 sm:pb-28 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-12 text-center">
            <h2 className="font-display text-[64px] leading-[1.06] text-ink">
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
