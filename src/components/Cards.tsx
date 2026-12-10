import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "@/lib/router";
import type { Industry, Project, Service } from "@/data/site";
import { INDUSTRY_ICONS, SERVICE_ICONS } from "./icons";
import { cn } from "@/utils/cn";

const TONES = ["bg-mint", "bg-aqua", "bg-lavender", "bg-white"];

export function ServiceCard({ s, index, tone }: { s: Service; index: number; tone?: string }) {
  const Icon = SERVICE_ICONS[s.slug];
  return (
    <Link
      to={`/services/${s.slug}`}
      className={cn("group relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-[28px] p-7 text-ink ring-1 ring-ink/5", tone ?? TONES[index % TONES.length])}
    >
      <span className="absolute inset-0 -z-10 translate-y-full rounded-[28px] bg-deep transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
      <span className="absolute -bottom-24 -right-24 -z-10 h-56 w-56 rounded-full bg-volt/0 blur-3xl transition-colors duration-700 group-hover:bg-volt/25" />
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-deep shadow-sm transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-volt group-hover:text-ink">
          <Icon size={24} strokeWidth={1.8} />
        </span>
        <span className="font-label text-xs text-deep/40 transition-colors duration-500 group-hover:text-aqua/50">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="mt-auto pt-10">
        <h3 className="text-2xl leading-tight transition-colors duration-500 group-hover:text-white">{s.name}</h3>
        <p className="mt-3 text-[0.95rem] text-deep/70 transition-colors duration-500 group-hover:text-aqua/75">{s.tagline}</p>
        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-deep transition-colors duration-500 group-hover:text-volt">
          Learn more
          <span className="grid h-8 w-8 place-items-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function IndustryCard({ i, index, className }: { i: Industry; index: number; className?: string }) {
  const Icon = INDUSTRY_ICONS[i.slug];
  return (
    <Link to={`/industries/${i.slug}`} className={cn("group relative block overflow-hidden rounded-[28px] bg-ink", className)} data-cursor="Explore">
      <div className="brand-img absolute inset-0">
        <img src={i.image} alt={i.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="relative flex h-full flex-col justify-between p-7">
        <div className="flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-volt backdrop-blur-md transition-colors duration-500 group-hover:bg-volt group-hover:text-ink">
            <Icon size={20} />
          </span>
          <span className="font-label text-xs text-white/50">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div>
          <h3 className="text-3xl text-white sm:text-4xl">{i.name}</h3>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
            <p className="overflow-hidden text-aqua/80">
              <span className="block pt-3">{i.tagline}</span>
            </p>
          </div>
          <span className="mt-5 block h-px w-12 bg-volt transition-all duration-700 group-hover:w-full" />
        </div>
      </div>
    </Link>
  );
}

export function ProjectCard({ p, className, tall, to }: { p: Project; className?: string; tall?: boolean; to?: string }) {
  const projectUrl = to ?? `/work/${p.slug}`;
  return (
    <article className={cn("group", className)}>
      <Link to={projectUrl} className="block" data-cursor="View" aria-label={`View project: ${p.title}`}>
        <div className={cn("brand-img overflow-hidden rounded-[28px]", tall ? "aspect-[4/5]" : "aspect-[4/3]")} data-img-reveal="up">
          <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105" />
        </div>
      </Link>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-[0.6rem] text-deep/50">{p.industry}</p>
          <h3 className="mt-2 text-2xl text-ink sm:text-3xl">
            <Link to={projectUrl} className="transition-colors hover:text-deep">{p.title}</Link>
          </h3>
          <p className="mt-2 max-w-md text-deep/70">{p.summary}</p>
        </div>
        <Link to={projectUrl} aria-label={`Open ${p.title}`} className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-volt group-hover:bg-volt">
          <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.services.map((s) => (
          <span key={s} className="rounded-full bg-mint px-3 py-1 text-xs font-medium text-deep">{s}</span>
        ))}
      </div>
    </article>
  );
}

export function FaqList({ items, light }: { items: { q: string; a: string }[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("divide-y border-y", light ? "divide-white/10 border-white/10" : "divide-ink/10 border-ink/10")} data-stagger>
      {items.map((f, i) => (
        <div key={i}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center gap-6 py-6 text-left"
          >
            <span className="font-label text-xs text-volt">{String(i + 1).padStart(2, "0")}</span>
            <span className={cn("flex-1 font-display text-xl sm:text-2xl", light ? "text-white" : "text-ink")}>{f.q}</span>
            <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500", open === i ? "rotate-45 bg-volt text-ink" : light ? "bg-white/10 text-white" : "bg-ink/5 text-ink")}>
              <Plus size={18} />
            </span>
          </button>
          <div className={cn("grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]", open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
            <div className="overflow-hidden">
              <p className={cn("max-w-3xl pb-7 pl-12 text-lg", light ? "text-aqua/70" : "text-deep/70")}>{f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}