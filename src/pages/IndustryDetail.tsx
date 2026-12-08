import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { INDUSTRIES, serviceBySlug, type Industry } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { INDUSTRY_ICONS, SERVICE_ICONS } from "@/components/icons";
import { Button, Eyebrow } from "@/components/ui";

export default function IndustryDetail({ industry }: { industry: Industry }) {
  useSeo(`${industry.name} Marketing & Support`, `${industry.tagline} ${industry.description}`);
  const Icon = INDUSTRY_ICONS[industry.slug];
  const services = industry.services.map(serviceBySlug).filter(Boolean) as NonNullable<ReturnType<typeof serviceBySlug>>[];
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);
  const serviceTrack = useRef<HTMLDivElement>(null);

  return (
    <>
      <section
        className="grain relative overflow-x-clip bg-deep pt-32 text-white sm:pt-36"
        style={{ paddingBottom: "calc(clamp(6rem, 20vw, 18rem) + 2rem)" }}
      >
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-32 top-20 h-[520px] w-[520px] rounded-full bg-volt/10 blur-[140px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/industries" className="ulink hover:text-white">Industries</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{industry.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-aqua/85">
            <Icon size={15} className="text-volt" />
            {industry.name}
          </div>

          <div className="mt-5 grid gap-8 border-b border-white/15 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-[2.5rem] leading-[1.04] sm:text-5xl lg:text-[3.25rem]">
                {industry.heroTitle ?? `Digital growth for the ${industry.name} industry`}
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-aqua/80 sm:text-xl">{industry.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:pb-1">
              <Button to="/contact" variant="volt">Free Strategy Call</Button>
              <Button to="/contact" variant="ghost">Get in touch</Button>
            </div>
          </div>

        </div>
      </section>

      <section className="flow-root bg-white pb-20 sm:pb-28">
        <div
          className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10"
          style={{ marginTop: "calc(0rem - clamp(6rem, 20vw, 18rem))" }}
        >
          <img
            src={industry.image}
            alt={`${industry.name} industry`}
            loading="eager"
            className="aspect-[16/8] w-full rounded-[20px] object-cover shadow-[0_30px_90px_-28px_rgba(0,0,0,0.65)] sm:aspect-[7/3] sm:rounded-[28px]"
          />
        </div>

        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <section aria-labelledby="industry-landscape-heading" className="mt-[clamp(4rem,7vw,6rem)] border-b border-ink/10 pb-10 sm:pb-12">
            <Eyebrow>Industry perspective</Eyebrow>
            <h2 id="industry-landscape-heading" className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
              Landscape &amp; trends
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-deep/75">{industry.description}</p>
          </section>

          <section aria-labelledby="industry-help-heading" className="pt-10 sm:pt-12">
            <Eyebrow>Our approach</Eyebrow>
            <h2 id="industry-help-heading" className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
              How we can help you
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-deep/75">
              {industry.helpText ?? `We shape marketing and support around the realities of ${industry.name.toLowerCase()}—connecting the right services to your goals and the challenges your team needs to solve.`}
            </p>
            <ul className="mt-5 space-y-3">
              {industry.solutions
                ? industry.solutions.map((solution) => (
                    <li key={solution.title} className="flex items-start gap-3 leading-relaxed text-deep/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                      <span><strong className="font-semibold text-ink">{solution.title}:</strong> {solution.description}</span>
                    </li>
                  ))
                : industry.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-3 leading-relaxed text-deep/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                      {challenge}
                    </li>
                  ))}
            </ul>
          </section>
        </div>
      </section>

      <section className="bg-mint py-16 sm:py-20" aria-labelledby="industry-services-heading">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Services for {industry.name}</Eyebrow>
              <h2 id="industry-services-heading" className="mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
                The right expertise for your next stage.
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Scroll services left"
                onClick={() => serviceTrack.current?.scrollBy({ left: -320, behavior: "smooth" })}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-white"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                aria-label="Scroll services right"
                onClick={() => serviceTrack.current?.scrollBy({ left: 320, behavior: "smooth" })}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-white"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          <div ref={serviceTrack} className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3">
            {services.map((service, index) => {
              const ServiceIcon = SERVICE_ICONS[service.slug] ?? ArrowRight;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex min-h-[220px] w-[min(78vw,280px)] shrink-0 snap-start flex-col rounded-[20px] bg-white p-6 text-ink shadow-sm transition-transform hover:-translate-y-1 sm:w-[280px]"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-deep transition-colors group-hover:bg-volt">
                      <ServiceIcon size={22} />
                    </span>
                    <span className="font-label text-xs text-deep/40">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-auto pt-8 font-display text-xl leading-tight">{service.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-deep/65">{service.tagline}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-10" aria-label="Explore other industries">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-5 sm:px-8 lg:px-10">
          <span className="mr-1 eyebrow text-deep/50">More industries</span>
          {others.map((other) => (
            <Link
              key={other.slug}
              to={`/industries/${other.slug}`}
              className="rounded-full border border-ink/10 px-4 py-2 text-sm text-deep transition-colors hover:border-volt hover:bg-volt hover:text-ink"
            >
              {other.name}
            </Link>
          ))}
          <Link to="/industries" className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-ink hover:text-deep">
            All industries <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <CTASection
        title={`Let's grow your\n${industry.name} *business.*`}
        text={`Talk with ZERVV about a practical growth plan for your ${industry.name.toLowerCase()} business.`}
      />
    </>
  );
}
