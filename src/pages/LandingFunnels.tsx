import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, Filter } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { categoryPageSlug, serviceBySlug } from "@/data/site";
import { LANDING_FUNNEL_PROJECTS } from "@/data/LandingFunnelsportfolio";
import { Button, Eyebrow, SplitText } from "@/components/ui";
import { MarketingPlanCTA } from "@/components/MarketingPlanCTA";

const PREVIEW_WIDTH = 1440;
const PREVIEW_HEIGHT = 3600;

function AutoScrollingWebsite({ title, url }: { title: string; url: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateScale = () => {
      if (!viewport.clientWidth) return;
      const scale = viewport.clientWidth / PREVIEW_WIDTH;
      viewport.style.setProperty("--preview-scale", String(scale));
      viewport.style.setProperty(
        "--preview-scroll-distance",
        `${Math.max(0, PREVIEW_HEIGHT - viewport.clientHeight / scale)}px`,
      );
    };

    const observer = new ResizeObserver(updateScale);
    observer.observe(viewport);
    updateScale();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={viewportRef} className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-deep">
      <div className="preview-scroll-track absolute left-0 top-0 h-[3600px] w-[1440px] origin-top-left">
        <iframe
          src={url}
          title={`${title} live website preview`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none h-full w-full border-0"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-deep/50 to-transparent" aria-hidden="true" />
    </div>
  );
}

export default function LandingFunnels() {
  const service = serviceBySlug("landing-pages-sales-funnels");
  if (!service) throw new Error("Landing Pages & Sales Funnels service data is missing.");

  useSeo(
    "Landing Pages & Sales Funnels — ZERVV",
    "Explore landing pages and sales funnels designed to turn campaign traffic into leads, bookings and sales.",
  );

  return (
    <>
      <style>{`
        .preview-scroll-track {
          transform: scale(var(--preview-scale, 0.22));
          transform-origin: top left;
          animation: preview-scroll 24s ease-in-out infinite alternate;
          will-change: transform;
        }
        @keyframes preview-scroll {
          0%, 8% {
            transform: scale(var(--preview-scale, 0.22)) translateY(0);
          }
          92%, 100% {
            transform: scale(var(--preview-scale, 0.22)) translateY(calc(-1 * var(--preview-scroll-distance, 0px)));
          }
        }
        .group:hover .preview-scroll-track,
        .group:focus-visible .preview-scroll-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .preview-scroll-track {
            animation: none;
          }
        }
      `}</style>
      <section className="grain relative isolate overflow-hidden bg-deep text-white">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-36 -top-32 h-[620px] w-[620px] rounded-full bg-volt/[0.09] blur-[160px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-aqua/65" data-hero-fade data-delay="0.1">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug("creative")}`} className="ulink hover:text-white">Services</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{service.name}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="relative z-10 py-4 lg:py-12">
              <h1 className="mt-6 max-w-3xl text-[clamp(2.8rem,5.8vw,5.8rem)] leading-[0.98] tracking-[-0.035em]" data-hero data-delay="0.3">
                <SplitText text={service.name} />
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl" data-hero-fade data-delay="0.45">
                {service.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3" data-hero-fade data-delay="0.55">
                <Button to="/contact" variant="volt">Get a Proposal</Button>
                <Button to={`/services/${categoryPageSlug("creative")}`} variant="ghost">More Web Services</Button>
              </div>
            </div>
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[680px] overflow-hidden rounded-[28px] lg:max-w-none" data-img-reveal="up">
              <div className="absolute inset-0 bg-volt/20" aria-hidden="true" />
              <img
                src={service.image}
                alt="Landing page displayed on a laptop"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-deep/10" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-ink sm:py-24 lg:py-28" aria-label="Overview and deliverables">
        <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-16 lg:px-10">
          <div>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink">Overview</h2>
            <p className="mt-4 max-w-4xl text-lg leading-relaxed text-ink" data-scrub-text>
              <SplitText mode="plain" text={service.description} />
            </p>
            <div className="mt-12 flex items-center gap-4" data-fade>
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-deep text-volt">
                <Filter size={27} />
              </span>
              <p className="max-w-xs text-deep/70">Delivered by a dedicated specialist, fully managed by ZERVV.</p>
            </div>
          </div>
          <div className="rounded-[30px] bg-mint p-7 sm:p-10" data-fade>
            <h2 className="font-display text-4xl leading-tight tracking-[-0.03em] text-ink">
              {service.pageContent?.deliverablesHeading ?? "What we deliver"}
            </h2>
            <ul className="mt-7 space-y-1" data-stagger>
              {service.pageContent?.deliverables?.map((item, index) => (
                <li key={item.title} className="flex items-start gap-4 border-b border-ink/10 py-4 last:border-0">
                  <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                    <Check size={15} strokeWidth={2.6} />
                  </span>
                  <span className="flex-1 text-ink">
                    <strong className="block text-xl leading-tight">{item.title}</strong>
                    <span className="mt-1 block text-xs leading-relaxed">{item.description}</span>
                  </span>
                  <span className="font-label text-[0.6rem] text-deep/40">0{index + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {service.pageContent?.whyItMatters && (
        <section className="bg-lavender py-20 text-ink sm:py-24 lg:py-28" aria-labelledby="landing-funnels-why-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 id="landing-funnels-why-heading" className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
              Why it matters
            </h2>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-deep/80">
              {service.pageContent.whyItMatters}
            </p>
          </div>
        </section>
      )}

      <section className="grain relative overflow-hidden bg-mint py-20 sm:py-24 lg:py-28" aria-labelledby="selected-projects-heading">
        <div className="pointer-events-none absolute -right-40 top-0 h-[460px] w-[460px] rounded-full bg-volt/10 blur-[140px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="selected-projects-heading" className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] text-ink">
                Selected landing pages &amp; sales funnels
              </h2>
            </div>
          </div>
          <div id="selected-projects" className="grid scroll-mt-24 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger="0.12">
            {LANDING_FUNNEL_PROJECTS.map((project, index) => (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[24px] bg-white p-3 shadow-[0_12px_35px_-24px_rgba(9,39,44,0.42)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-25px_rgba(9,39,44,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep"
                aria-label={`Open ${project.title} in a new tab`}
              >
                <div className="relative overflow-hidden rounded-[16px]" data-img-reveal="up">
                  <AutoScrollingWebsite title={project.title} url={project.url} />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-label text-[0.55rem] text-deep backdrop-blur">
                    0{index + 1} / 04
                  </span>
                </div>
                <div className="flex flex-1 items-end justify-between gap-3 px-2 pb-2 pt-4">
                  <h2 className="text-base leading-snug text-ink sm:text-lg">{project.title}</h2>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 text-deep transition-all duration-300 group-hover:rotate-45 group-hover:border-volt group-hover:bg-volt">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <MarketingPlanCTA
        title={"Get your free\nLanding page *plan.*"}
        text="Book a free strategy call with a ZERVV specialist. We'll review your campaign goals, offer and customer journey, then map out a landing page or sales funnel built to convert more visitors into leads and sales."
      />
    </>
  );
}
