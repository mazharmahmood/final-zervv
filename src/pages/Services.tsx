import { Fragment } from "react";
import { useSeo } from "@/lib/seo";
import { SERVICES, categoryPageSlug } from "@/data/site";
import { Link } from "@/lib/router";
import { CTASection, PageHero } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { Button, Eyebrow, Marquee } from "@/components/ui";
import { Process } from "./Home";
import { BrandShowcase } from "@/components/BrandShowcase";
import { cn } from "@/utils/cn";

const SERVICE_PILLARS = [
  {
    key: "performance",
    id: "paid-media",
    name: "Paid Media",
    how: ["Lead Generation", "Account Based Marketing", "Performance Marketing"],
    platforms: [
      { name: "Google Ads" },
      { name: "LinkedIn Ads" },
      { name: "TikTok Ads" },
    ],
  },
  {
    key: "creative",
    id: "web-design-development",
    name: "Web Design & Development",
    how: ["UI/UX design", "Forms", "Landing pages & Sales funnel", "E-Commerce Store"],
    platforms: [
      { name: "WordPress" },
      { name: "Go High Level" },
      { name: "Webflow" },
      { name: "Loveable" },
    ],
  },
  {
    key: "graphic",
    id: "graphic-designing",
    name: "Graphic Designing",
    how: ["Branding", "Social Media Design", "Packaging Concepts", "Brochures", "Advertising Creatives", "Logo Design"],
    platforms: [
      { name: "Canva" },
      { name: "Adobe Photoshop" },
      { name: "Illustrator" },
      { name: "Affinity" },
      { name: "Figma" },
    ],
  },
  {
    key: "automation",
    id: "marketing-automation",
    name: "Marketing Automation",
    how: ["Email & SMS Marketing", "CRM Integration", "E-Commerce Marketing", "Business Process Marketing"],
    platforms: [
      { name: "Zapier" },
      { name: "Go High Level" },
      { name: "HubSpot" },
      { name: "Klaviyo" },
      { name: "Instantly" },
    ],
  },
  {
    key: "seo",
    id: "seo-geo",
    name: "SEO & GEO",
    how: ["Organic Content Strategies", "Tracking & Analytics"],
    platforms: [
      { name: "Google Ads" },
      { name: "Chatbot Ads" },
    ],
  },
] as const;

export default function Services() {
  useSeo("Services — Paid Media, Web, Design, Automation & SEO", "Explore ZERVV services across paid media, web design and development, graphic design, marketing automation, and SEO and GEO.");
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={"Everything you need\nto *grow.*"}
        text="Five focused disciplines to reach the right audience, build your brand and grow your business."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          {SERVICE_PILLARS.map((pillar, i) => (
            <Link key={pillar.id} to={`/services/${categoryPageSlug(pillar.key)}`} className="group flex items-center gap-3 rounded-full border border-white/15 py-2 pl-2 pr-5 text-sm text-white transition-colors duration-300 hover:border-volt hover:bg-volt hover:text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 font-label text-[0.6rem] text-volt transition-colors group-hover:bg-ink">
                0{i + 1}
              </span>
              {pillar.name}
            </Link>
          ))}
        </div>
      </PageHero>

      {SERVICE_PILLARS.map((pillar, i) => {
        const light = i % 2 === 0;
        return (
          <Fragment key={pillar.id}>
          <section id={pillar.id} className={cn("relative py-20 sm:py-28", light ? "bg-white" : "bg-lavender")}>
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
                <div>
                  <Eyebrow>0{i + 1} / 05 · Service focus</Eyebrow>
                  <h2 className="mt-5 text-[2rem] leading-[1.1] text-ink sm:text-[2.6rem] lg:text-[3.25rem]" data-split>{pillar.name}</h2>
                  <div className="mt-8">
                    <Button to={`/services/${categoryPageSlug(pillar.key)}`} variant="dark">
                      {`Explore ${pillar.name}`}
                    </Button>
                  </div>
                </div>
                <div className="grid gap-10 sm:grid-cols-2">
                  <div>
                    <h3 className="eyebrow text-deep/55">How We Get There</h3>
                    <ul className="mt-5 space-y-3">
                      {pillar.how.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-deep/80">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="eyebrow text-deep/55">Where We Reach Them</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {pillar.platforms.map((platform) => (
                        <span
                          key={platform.name}
                          className="inline-flex items-center rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-deep"
                        >
                          {platform.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {pillar.id === "graphic-designing" && <BrandShowcase />}
          </Fragment>
        );
      })}

      <section className="bg-white py-20 sm:py-28" aria-labelledby="detailed-services-heading">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Eyebrow>Explore our services</Eyebrow>
          <h2 id="detailed-services-heading" className="mt-5 max-w-2xl text-[2rem] leading-[1.1] text-ink sm:text-[2.7rem]">
            Specialist services, built around your goals.
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} s={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-volt py-5 text-ink">
        <Marquee items={["Strategy", "Execution", "Optimization", "Growth", "Support"]} className="font-display text-2xl sm:text-3xl" speed={35} />
      </div>
      <Process />
      <CTASection />
    </>
  );
}
