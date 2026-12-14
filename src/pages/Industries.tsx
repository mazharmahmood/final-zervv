import { useSeo } from "@/lib/seo";
import { INDUSTRIES } from "@/data/site";
import { PageHero } from "@/components/Sections";
import { IndustryCard } from "@/components/Cards";
import { PaidMediaConsultationCTA } from "@/components/PaidMediaConsultationCTA";
import { SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

const SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-6",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-3",
];

const STEPS = [
  { n: "01", title: "Understand your market", text: "We learn your customers, competitors and buying cycle before recommending anything." },
  { n: "02", title: "Adapt proven playbooks", text: "We tailor channels, messaging and workflows to the realities of your industry." },
  { n: "03", title: "Measure what matters", text: "We track the metrics your business actually runs on — and optimize continuously." },
];

export default function Industries() {
  useSeo("Industries We Serve", "ZERVV delivers tailored growth strategies for real estate, healthcare, e-commerce, SaaS, professional services, agencies, education, startups, food and beverage, recruiting, consulting and logistics.");
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={"Solutions across\n*industries.*"}
        text="Tailored marketing and support solutions that drive results for businesses of all sizes — whatever market you compete in."
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-6 lg:px-10" data-stagger>
          {INDUSTRIES.map((ind, i) => (
            <IndustryCard key={ind.slug} i={ind} index={i} className={cn("h-[420px] lg:h-[480px]", SPANS[i], i === 7 && "sm:col-span-2 lg:h-[420px]")} />
          ))}
        </div>
      </section>

      <section className="bg-mint py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <SectionHeading title="Industry-aware. *Outcome-obsessed.*" />
          <div className="mt-16 grid gap-5 md:grid-cols-3" data-stagger>
            {STEPS.map((s) => (
              <div key={s.n} className="group relative overflow-hidden rounded-[28px] bg-white p-9">
                <span className="pointer-events-none absolute -right-2 -top-6 font-label text-[8rem] leading-none text-mint transition-colors duration-500 group-hover:text-volt/30">{s.n}</span>
                <h3 className="relative mt-16 text-2xl text-ink">{s.title}</h3>
                <p className="relative mt-3 text-deep/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PaidMediaConsultationCTA />
    </>
  );
}
