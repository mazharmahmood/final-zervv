import { useState } from "react";
import { useSeo } from "@/lib/seo";
import { CATEGORIES, PROJECTS, STATS, type CategoryKey } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ProjectCard } from "@/components/Cards";
import { WorkShowreel } from "@/components/WorkShowreel";
import { Button, Eyebrow, RollingNumber } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function Work() {
  useSeo("Our Work — Project Showcases", "Explore the growth systems ZERVV builds: lead engines, e-commerce growth, websites, branding and dedicated support operations.");
  const [filter, setFilter] = useState<CategoryKey | "all">("all");
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      {/* The showreel opens the page: SEE → OUR → PORTFOLIO around the mark */}
      <WorkShowreel />

      {/* handoff: a lit stage edge, not a grey wash between dark and light */}
      <div className="relative h-20 overflow-hidden bg-ink sm:h-28" aria-hidden="true">
        <div
          className="absolute inset-x-0 bottom-0 h-full"
          style={{ background: "radial-gradient(130% 100% at 50% 148%, rgba(31,230,7,0.4), rgba(31,230,7,0.08) 46%, transparent 72%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-volt to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-volt/40 to-transparent blur-[3px]" />
      </div>

      <section id="selected-work" className="bg-white pb-20 pt-4 sm:pb-28 sm:pt-6">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-12 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Selected Work</Eyebrow>
              <h2 className="mt-5 max-w-xl font-display text-[2rem] leading-[1.06] text-ink sm:text-[2.7rem] lg:text-[3.1rem]">
                Growth systems, built and <span className="accent-mark">run.</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg text-deep/70">
                A look at the kinds of systems we design and run. Detailed case studies are shared
                privately during consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-10 lg:justify-end">
              {STATS.slice(0, 2).map((st) => (
                <div key={st.label}>
                  <p className="font-display text-[2.6rem] leading-none text-ink sm:text-[3.2rem]">
                    <RollingNumber value={st.value} suffix={st.suffix} />
                  </p>
                  <p className="eyebrow mt-3 text-[0.56rem] text-deep/50">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {[
              { key: "all" as const, name: "All work", n: PROJECTS.length },
              ...CATEGORIES.map((c) => ({ key: c.key, name: c.name, n: PROJECTS.filter((p) => p.category === c.key).length })),
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "group flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                  filter === f.key ? "bg-deep text-volt" : "bg-mint text-deep hover:bg-aqua",
                )}
              >
                {f.name}
                <span className={cn("font-label text-[0.6rem]", filter === f.key ? "text-volt/70" : "text-deep/40")}>
                  {String(f.n).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <div key={filter} className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {list.map((p, i) => (
              <ProjectCard key={p.slug} p={p} tall={i % 3 === 0} className={cn("animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both]", i % 2 === 1 && "md:mt-28")} />
            ))}
          </div>
          {list.length === 0 && (
            <div className="mt-14 overflow-hidden rounded-[28px] bg-deep p-8 text-white sm:p-12">
              <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr] sm:items-end">
                <div>
                  <Eyebrow light>{CATEGORIES.find((c) => c.key === filter)?.name}</Eyebrow>
                  <p className="mt-5 font-display text-[1.7rem] leading-tight sm:text-[2.2rem]">
                    This work is under NDA — we walk through it live.
                  </p>
                  <p className="mt-4 max-w-lg text-aqua/70">
                    {CATEGORIES.find((c) => c.key === filter)?.description} Book a strategy call and we'll
                    show you the relevant engagements in detail.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 sm:justify-end">
                  <Button to="/contact" variant="volt">Book a Call</Button>
                  <Button variant="ghost" onClick={() => setFilter("all")}>See all work</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection title={"Your project\ncould be *next.*"} />
    </>
  );
}
