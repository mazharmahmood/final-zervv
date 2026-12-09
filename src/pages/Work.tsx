import { ArrowUpRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { PROJECTS } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { WorkShowreel } from "@/components/WorkShowreel";

export default function Work() {
  useSeo("Our Work — Project Showcases", "Explore the growth systems ZERVV builds: lead engines, e-commerce growth, websites, branding and dedicated support operations.");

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
          <h2 className="mb-7 font-label text-xs font-semibold uppercase tracking-[0.3em] text-deep sm:mb-9">
            Work
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-stagger>
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                to={`/work/${p.slug}`}
                className="group relative isolate aspect-[1.16/1] overflow-hidden rounded-[14px] bg-deep"
                aria-label={`View project: ${p.title}`}
                data-cursor="View"
              >
                <span className="brand-img absolute inset-0" data-img-reveal="up">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                  <span>
                    <span className="eyebrow block text-[0.55rem] text-aqua/75">{p.industry}</span>
                    <span className="mt-2 block font-display text-xl leading-tight sm:text-2xl">{p.title}</span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:border-volt group-hover:bg-volt group-hover:text-ink">
                    <ArrowUpRight size={17} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={"Your project\ncould be *next.*"} />
    </>
  );
}
