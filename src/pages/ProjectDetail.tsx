import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { PROJECTS, PROJECT_DETAILS, serviceBySlug, type Project } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { BrandImage, Button, Eyebrow, SectionHeading, SplitText } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function ProjectDetail({ project }: { project: Project }) {
  const d = PROJECT_DETAILS[project.slug];
  useSeo(`${project.title} — ${project.industry} Project`, d.overview);

  const services = d.serviceSlugs.map(serviceBySlug).filter(Boolean) as NonNullable<ReturnType<typeof serviceBySlug>>[];
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      {/* Hero */}
      <section className="grain relative flex min-h-[88svh] items-end overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={project.image}
            alt=""
            className={cn(
              "w-full",
              project.bright ? "h-full object-contain p-4 sm:p-8" : "h-[120%] object-cover grayscale",
            )}
            data-parallax={project.bright ? undefined : "10"}
          />
        </div>
        <div className={cn("absolute inset-0 mix-blend-multiply", project.bright ? "bg-ink/25" : "bg-deep/60")} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-40 sm:px-8 sm:pb-24 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70" data-hero-fade data-delay="0.2">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/work" className="ulink hover:text-white">Our Work</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{project.title}</span>
          </nav>
          <div data-hero-fade data-delay="0.15">
            <Eyebrow light>{project.industry}</Eyebrow>
          </div>
          <h1 className="mt-6 max-w-5xl text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[5rem]" data-hero data-delay="0.25">
            <SplitText text={project.title} />
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-xl text-aqua/80" data-hero-fade data-delay="0.7">{project.summary}</p>
            <div className="flex flex-wrap gap-3" data-hero-fade data-delay="0.85">
              <Button to="/contact" variant="volt">Start a Similar Project</Button>
              <Button to="/work" variant="ghost">All Work</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Project facts */}
      <section className="bg-volt text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">
          <div>
            <p className="eyebrow text-[0.6rem] text-ink/60">Industry</p>
            <p className="mt-2 font-display text-xl">{project.industry}</p>
          </div>
          <div>
            <p className="eyebrow text-[0.6rem] text-ink/60">Services</p>
            <p className="mt-2 font-display text-xl">{project.services.join(", ")}</p>
          </div>
          <div>
            <p className="eyebrow text-[0.6rem] text-ink/60">Engagement</p>
            <p className="mt-2 font-display text-xl">Fully managed by ZERVV</p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-10">
          <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">Overview</h2>
          <p className="font-display text-[1.75rem] leading-[1.3] text-ink sm:text-[2.4rem]" data-scrub-text>
            <SplitText mode="plain" text={d.overview} />
          </p>
        </div>
      </section>

      {/* Challenge & goals */}
      <section className="bg-lavender py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="rounded-[28px] bg-white p-8 sm:p-12" data-fade>
            <p className="eyebrow text-[0.62rem] text-deep/60">The challenge</p>
            <h2 className="mt-6 text-[1.75rem] leading-[1.2] text-ink sm:text-[2.2rem]">{d.challenge}</h2>
          </div>
          <div className="rounded-[28px] bg-deep p-8 text-white sm:p-12" data-fade data-delay="0.1">
            <p className="eyebrow text-[0.62rem] text-volt">The goals</p>
            <ul className="mt-6 space-y-1">
              {d.goals.map((g) => (
                <li key={g} className="flex items-start gap-4 border-b border-white/10 py-4 last:border-0">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-volt text-ink">
                    <Check size={14} strokeWidth={2.6} />
                  </span>
                  <span className="text-lg text-aqua/90">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="grid-lines absolute inset-0" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <SectionHeading light eyebrow="Our approach" title="How we *built* it." />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {d.approach.map((a, i) => (
              <div key={a.title} className="group rounded-[28px] border border-white/10 bg-deep/40 p-8 transition-colors duration-500 hover:border-volt/50 hover:bg-deep">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-volt/40 font-label text-xs text-volt transition-colors duration-500 group-hover:bg-volt group-hover:text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-10 text-2xl">{a.title}</h3>
                <p className="mt-3 text-aqua/65">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white pt-24 sm:pt-32">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr] lg:px-10">
          <BrandImage src={d.gallery[0]} alt={`${project.title} visual`} bright={project.bright} className="aspect-[3/2] rounded-[28px]" reveal="up" />
          <BrandImage src={d.gallery[1]} alt={`${project.title} detail`} bright={project.bright} className="aspect-[3/2] rounded-[28px]" reveal="up" />
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:px-10">
          <SectionHeading eyebrow="Scope of work" title="What we *delivered.*" />
          <ul className="grid gap-4 sm:grid-cols-2" data-stagger>
            {d.deliverables.map((x, i) => (
              <li key={x} className="flex items-center gap-4 rounded-[20px] bg-mint px-6 py-5">
                <span className="font-label text-xs text-deep/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg text-ink">{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services used */}
      <section className="bg-aqua py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Services involved" title="The services *behind* it." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} index={i} tone="bg-white" />
            ))}
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <section className="bg-deep text-white">
        <div className="mx-auto grid max-w-[1440px] sm:grid-cols-2">
          <Link to={`/work/${prev.slug}`} className="group flex items-center gap-5 border-b border-white/10 px-5 py-10 sm:border-b-0 sm:border-r sm:px-8 lg:px-10">
            <ArrowLeft className="shrink-0 text-volt transition-transform duration-500 group-hover:-translate-x-1" />
            <span>
              <span className="eyebrow block text-[0.6rem] text-aqua/50">Previous project</span>
              <span className="mt-2 block font-display text-2xl transition-colors group-hover:text-volt sm:text-3xl">{prev.title}</span>
            </span>
          </Link>
          <Link to={`/work/${next.slug}`} className="group flex items-center justify-end gap-5 px-5 py-10 text-right sm:px-8 lg:px-10">
            <span>
              <span className="eyebrow block text-[0.6rem] text-aqua/50">Next project</span>
              <span className="mt-2 block font-display text-2xl transition-colors group-hover:text-volt sm:text-3xl">{next.title}</span>
            </span>
            <ArrowRight className="shrink-0 text-volt transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <CTASection title={"Want results\nlike *these?*"} />
    </>
  );
}
