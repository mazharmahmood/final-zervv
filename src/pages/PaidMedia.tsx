import type { CSSProperties } from "react";
import { ArrowUpRight, Building2, Check, Magnet, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { categoryByKey, IMG } from "@/data/site";
import { ServiceHero } from "@/components/ServiceHero";
import { Button, Eyebrow } from "@/components/ui";
import { Link } from "@/lib/router";
import { PaidMediaCreativeReel } from "@/components/PaidMediaCreativeReel";
import { MarketingPlanCTA } from "@/components/MarketingPlanCTA";

const CATEGORY = categoryByKey("performance");
const APPROACH_CARDS: { slug: string; name: string; Icon: LucideIcon }[] = [
  { slug: "lead-generation", name: "Lead Generation", Icon: Target },
  { slug: "account-based-marketing", name: "Account-Based Marketing", Icon: Building2 },
  { slug: "paid-advertising", name: "Performance Marketing", Icon: TrendingUp },
];

const STRATEGY_COMPARISON = [
  { metric: "Sales cycles", leadGen: "1 - 3 Months", abm: "3-6 months", paidAdvertising: "Days to 1 Month" },
  { metric: "Deal Size", leadGen: "Low to Mid", abm: "High, named accounts", paidAdvertising: "Low to High" },
  { metric: "You optimize for", leadGen: "Lead volume & CPL", abm: "Account engagement & win rate", paidAdvertising: "No. of leads/ ads clicks and CPC" },
];

export default function PaidMedia() {
  useSeo(
    "Paid Media — ZERVV",
    "Three specialized services. Seven powerful platforms. One dedicated team. We turn strategic marketing into measurable business growth.",
  );
  return (
    <>
      <ServiceHero
        category="Paid Media"
        title="Hire a Paid Media"
        accent="Powerhouse."
        text="Three specialized services. Seven powerful platforms. One dedicated team. We turn strategic marketing into measurable business growth."
        image={IMG.creator}
        imageAlt="Creative professional producing content for a paid media campaign"
        platforms={CATEGORY.platforms}
        variant="paid-media"
      />

      <section className="border-b border-ink/10 bg-white py-9 sm:py-12" aria-label="Past client">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8 lg:px-10">
          <p className="eyebrow text-deep/55">A brand we’ve worked with</p>
          <img
            src="/paid-media/start2finish-logo.webp"
            alt="Start 2 Finish"
            className="h-16 w-[260px] object-contain sm:h-[76px]"
          />
        </div>
      </section>

      <PaidMediaCreativeReel
        title={<>Creatives that<span className="accent-mark"> create demand</span></>}
        description="From powerful ideas to engaging videos, we create content that gets your brand noticed and remembered."
      />

      <section className="overflow-hidden border-y border-ink/10 bg-volt py-5">
        <div className="marquee" aria-label="Paid media platforms">
          <div className="marquee-track" style={{ "--marquee-speed": "28s" } as CSSProperties}>
            {[...CATEGORY.platforms, ...CATEGORY.platforms].map((platform, index) => (
              <span key={`${platform}-${index}`} className="flex items-center px-7 font-display text-xl text-ink sm:px-10 sm:text-2xl">
                {platform}
                <span className="ml-12 h-2 w-2 rounded-full bg-ink/25" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lavender py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl" data-fade>
            <h2 className="text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[1.04]">
              Proven strategies <span className="accent-mark">with punch</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/70">
              No one-size-fits-all strategies. We build customized marketing plans around your objectives, selecting the right channels and KPIs to drive meaningful results.
            </p>
            <Button to="/services" variant="outline-dark" icon={false} className="mt-7">
              All services
            </Button>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
            {APPROACH_CARDS.map(({ slug, name, Icon }, index) => (
              <Link
                key={slug}
                to={`/services/${slug}`}
                className="group relative isolate flex min-h-[340px] flex-col overflow-hidden rounded-[18px] bg-white p-7 text-ink ring-1 ring-ink/5 transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-24px_rgba(9,34,40,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep sm:p-8"
                aria-label={`Explore approach: ${name}`}
              >
                <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-deep transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                <span className="absolute right-8 top-8 font-label text-xs text-deep/40 transition-colors duration-500 group-hover:text-aqua/50 group-focus-visible:text-aqua/50">
                  0{index + 1}
                </span>
                <span className="grid h-20 w-20 place-items-center text-ink transition-all duration-500 group-hover:rotate-[-8deg] group-hover:text-volt group-focus-visible:rotate-[-8deg] group-focus-visible:text-volt">
                  <Icon size={64} strokeWidth={1.5} />
                </span>
                <div className="mt-auto pt-12">
                  <h3 className="text-2xl leading-tight transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
                    {name}
                  </h3>
                  <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                    <span className="overflow-hidden">
                      <span className="mt-4 inline-flex translate-y-2 items-center gap-2 rounded-full bg-volt px-4 py-2 text-sm font-medium text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
                        Explore approach
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="rounded-[28px] bg-lavender p-6 sm:p-10 lg:p-14">
            <div data-fade>
              <h2 className="font-sans text-[clamp(2rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.035em]">
                Strategy defines success
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-deep/75 sm:text-lg">
                Most clients combine two approaches over time. The first one depends on how your buyers buy.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[700px] table-fixed text-left">
                <caption className="sr-only">Comparison of lead generation, account-based marketing, and paid advertising</caption>
                <thead>
                  <tr className="border-b border-ink/15">
                    <th scope="col" className="w-[30%] pb-4 pr-5 font-normal"><span className="sr-only">Metric</span></th>
                    <th scope="col" className="pb-4 pr-5 text-lg font-medium text-ink sm:text-xl">Lead Gen</th>
                    <th scope="col" className="pb-4 pr-5 text-lg font-medium text-ink sm:text-xl">ABM</th>
                    <th scope="col" className="pb-4 text-lg font-medium text-ink sm:text-xl">Paid Advertising</th>
                  </tr>
                </thead>
                <tbody>
                  {STRATEGY_COMPARISON.map((row) => (
                    <tr key={row.metric} className="border-b border-ink/10 last:border-0">
                      <th scope="row" className="py-4 pr-5 text-sm font-normal text-deep/65 sm:py-5 sm:text-base">{row.metric}</th>
                      <td className="py-4 pr-5 text-sm text-ink sm:py-5 sm:text-base">{row.leadGen}</td>
                      <td className="py-4 pr-5 text-sm text-ink sm:py-5 sm:text-base">{row.abm}</td>
                      <td className="py-4 text-sm text-ink sm:py-5 sm:text-base">{row.paidAdvertising}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-col gap-5 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-base text-ink sm:text-lg">Want to see what this would look like for your targets?</p>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact" variant="dark">Free Strategy Call</Button>
                <Button to="/contact" variant="outline-dark">Get in touch</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-aqua py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid overflow-hidden rounded-[32px] bg-white lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[420px] overflow-hidden sm:min-h-[540px]" data-img-reveal="up">
              <img
                src={IMG.analytics}
                alt="Marketing team reviewing campaign performance"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-deep/25 mix-blend-multiply" aria-hidden="true" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
              <Eyebrow>Built for better decisions</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.04]">
                Every click should tell
                <span className="accent-mark"> us something.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-deep/70">
                We focus on the signals that connect marketing activity to real business movement—without losing sight of creative and audience experience.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2" data-stagger>
                {[
                  "Clear measurement plans",
                  "Audience and creative tests",
                  "Budget pacing",
                  "Plain-language reporting",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-medium text-ink">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-deep">
                      <Check size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Button to="/contact" variant="dark">Start a conversation</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingPlanCTA />
    </>
  );
}

