import type { CSSProperties } from "react";
import { ArrowUpRight, Building2, Magnet, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { categoryByKey, IMG } from "@/data/site";
import { ServiceHero } from "@/components/ServiceHero";
import { PaidMediaHeroAnimation } from "@/components/PaidMediaHeroAnimation";
import { Button, Eyebrow } from "@/components/ui";
import { Link } from "@/lib/router";
import {
  PaidMediaCreativeReel,
  type CreativeShowcaseItem,
} from "@/components/PaidMediaCreativeReel";
import { MarketingPlanCTA } from "@/components/MarketingPlanCTA";
import { PaidMediaTrustSection } from "@/components/ClientLogoMarquee";

const CATEGORY = categoryByKey("performance");
const APPROACH_CARDS: { slug: string; name: string; Icon: LucideIcon; image: string }[] = [
  { slug: "lead-generation", name: "Lead Generation", Icon: Target, image: IMG.realEstate },
  { slug: "account-based-marketing", name: "Account-Based Marketing", Icon: Building2, image: IMG.meeting },
  { slug: "paid-advertising", name: "Performance Marketing", Icon: TrendingUp, image: IMG.analytics },
];

const STRATEGY_COMPARISON = [
  { metric: "Sales cycles", leadGen: "1 - 3 Months", abm: "3-6 months", paidAdvertising: "Days to 1 Month" },
  { metric: "Deal Size", leadGen: "Low to Mid", abm: "High, named accounts", paidAdvertising: "Low to High" },
  { metric: "You optimize for", leadGen: "Lead volume & CPL", abm: "Account engagement & win rate", paidAdvertising: "No. of leads/ ads clicks and CPC" },
];

const PAID_MEDIA_SHOWCASE_ITEMS: CreativeShowcaseItem[] = [
  {
    type: "video",
    src: "/meta-ads/meta-campaign-video.mp4",
    label: "9:16 · Reel",
    alt: "Paid media campaign Reel video",
    shape: "reel",
  },
  {
    type: "image",
    src: "/paid-media/start2finish-foundation-friday.webp",
    label: "Display · 250x250",
    alt: "Start 2 Finish Foundation Friday campaign",
    stackGroup: "left-stack",
    shape: "stackNarrow",
  },
  {
    type: "image",
    src: "/paid-media/start2finish-startup-class.webp",
    label: "Display · 250x250",
    alt: "Start 2 Finish childcare startup class campaign",
    stackGroup: "left-stack",
  },
  {
    type: "image",
    src: "/paid-media/proplan-engineering-campaign.webp",
    label: "1:1 · Static",
    alt: "ProPlan Engineering campaign for planning, design and project coordination",
    shape: "feature",
  },
  {
    type: "image",
    src: "/paid-media/lume-skin-glow-serum.webp",
    label: "4:5 · Static",
    alt: "LuméSkin Glow Boost Serum campaign creative",
    stackGroup: "right-stack",
    shape: "stackNarrow",
  },
  {
    type: "image",
    src: "/paid-media/prime-realty-campaign.webp",
    label: "1:1 · Static",
    alt: "PrimeRealty campaign promoting qualified property buyers and real estate leads",
    stackGroup: "right-stack",
  },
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
        visual={<PaidMediaHeroAnimation />}
        platforms={CATEGORY.platforms}
        variant="paid-media"
      />

      <PaidMediaTrustSection logoDisplay="image-marquee" trustCopy="zervv" />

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

      <PaidMediaCreativeReel
        title="Creatives that create demand"
        description="From thought-leader ads to vertical video: the work that earns attention before buyers are in-market."
        showcaseItems={PAID_MEDIA_SHOWCASE_ITEMS}
        layout="agency"
      />

      <section className="bg-lavender py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl" data-fade>
            <h2 className="text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[1.04]">
              Proven strategies <span className="accent-mark">with punch</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/70">
              No one-size-fits-all strategies. We build customized marketing plans around your objectives, selecting the right channels and KPIs to drive meaningful results.
            </p>
            <Button to="/services/paid-media" variant="outline-dark" icon={false} className="mt-7">
              All services
            </Button>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
            {APPROACH_CARDS.map(({ slug, name, Icon, image }, index) => (
              <Link
                key={slug}
                to={`/services/${slug}`}
                className="paid-approach-card group relative isolate flex min-h-[340px] flex-col overflow-hidden bg-ink p-7 text-white transition-[transform,box-shadow,color] duration-500 hover:-translate-y-2 hover:text-ink hover:shadow-[0_24px_60px_-24px_rgba(9,34,40,0.28)] focus-visible:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt sm:p-8"
                aria-label={`Explore approach: ${name}`}
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-70 group-focus-visible:opacity-70"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-deep/75 transition-colors duration-500 group-hover:bg-white/75 group-focus-visible:bg-white/75"
                />
                <span className="absolute right-8 top-8 z-10 font-label text-xs text-aqua/70 transition-colors duration-500 group-hover:text-deep/60 group-focus-visible:text-deep/60">
                  0{index + 1}
                </span>
                <span className="relative z-10 grid h-20 w-20 place-items-center text-volt transition-all duration-500 group-hover:rotate-[-8deg] group-hover:text-ink group-focus-visible:rotate-[-8deg] group-focus-visible:text-ink">
                  <Icon size={64} strokeWidth={1.5} />
                </span>
                <div className="relative z-10 mt-auto pt-12">
                  <h3 className="text-2xl leading-tight text-white transition-colors duration-500 group-hover:text-ink group-focus-visible:text-ink">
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
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.035em]">
                Strategy defines success
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-relaxed text-deep/75 sm:text-lg">
                Most clients combine two approaches over time. The first one depends on how your buyers buy.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[700px] table-fixed text-left">
                <caption className="sr-only">Comparison of lead generation, account-based marketing and paid advertising</caption>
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
                      <th scope="row" className="py-4 pr-5 text-sm font-semibold text-deep/65 sm:py-5 sm:text-base">{row.metric}</th>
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
                <Button to="/about?s=about-inquiry" variant="outline-dark">Get in touch</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingPlanCTA />
    </>
  );
}

