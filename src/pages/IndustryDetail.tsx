import { ArrowRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { INDUSTRIES, serviceBySlug, type Industry } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { INDUSTRY_ICONS } from "@/components/icons";
import { Button, Eyebrow, SectionHeading, SplitText } from "@/components/ui";

export default function IndustryDetail({ industry }: { industry: Industry }) {
  useSeo(`${industry.name} Marketing & Support`, `${industry.tagline} ${industry.description}`);
  const Icon = INDUSTRY_ICONS[industry.slug];
  const services = industry.services.map(serviceBySlug).filter(Boolean) as NonNullable<ReturnType<typeof serviceBySlug>>[];
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);

  return (
    <>
      {/* Full-bleed hero */}
      <section className="grain relative flex min-h-[92svh] items-end overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img src={industry.image} alt="" className="h-[120%] w-full object-cover grayscale" data-parallax="10" />
        </div>
        <div className="absolute inset-0 bg-deep/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-40 sm:px-8 sm:pb-24 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70" data-hero-fade data-delay="0.2">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/industries" className="ulink hover:text-white">Industries</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{industry.name}</span>
          </nav>
          <div className="flex items-center gap-4" data-hero-fade data-delay="0.15">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-volt text-ink">
              <Icon size={24} />
            </span>
            <span className="eyebrow text-aqua/70">Industry</span>
          </div>
          <h1 className="mt-6 max-w-5xl text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[5rem]" data-hero data-delay="0.25">
            <SplitText text={industry.name} />
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-xl text-aqua/80" data-hero-fade data-delay="0.7">{industry.tagline}</p>
            <div className="flex flex-wrap gap-3" data-hero-fade data-delay="0.85">
              <Button to="/contact" variant="volt">Book a Consultation</Button>
              <Button to="/industries" variant="ghost">All Industries</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-10">
          <Eyebrow>Overview</Eyebrow>
          <p className="font-display text-[1.75rem] leading-[1.3] text-ink sm:text-[2.4rem]" data-scrub-text>
            <SplitText mode="plain" text={industry.description} />
          </p>
        </div>
      </section>

      {/* Challenges */}
      <section className="bg-lavender py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Challenges we solve" title="What's holding *growth* back." />
          <div className="mt-16 grid gap-5 md:grid-cols-3" data-stagger>
            {industry.challenges.map((c, i) => (
              <div key={c} className="group flex min-h-[260px] flex-col justify-between rounded-[28px] bg-white p-8 transition-colors duration-500 hover:bg-deep">
                <span className="font-label text-sm text-deep/40 transition-colors group-hover:text-volt">0{i + 1}</span>
                <div>
                  <span className="mb-6 block h-[3px] w-10 rounded-full bg-volt transition-all duration-700 group-hover:w-24" />
                  <h3 className="text-2xl text-ink transition-colors group-hover:text-white sm:text-3xl">{c}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we help */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="How we help" title={`Recommended services for *${industry.name.split(" ")[0]}*`} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Other industries */}
      <section className="bg-deep py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Eyebrow light>Other industries</Eyebrow>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/industries/${o.slug}`} className="group flex items-center justify-between py-5">
                  <span className="font-display text-2xl text-white/80 transition-all duration-500 group-hover:translate-x-3 group-hover:text-volt sm:text-4xl">{o.name}</span>
                  <ArrowRight className="text-white/30 transition-all duration-500 group-hover:-rotate-45 group-hover:text-volt" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
