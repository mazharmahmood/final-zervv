import { platformPageSlug, servicesIn, type Category } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { ServiceHero } from "@/components/ServiceHero";
import { AutomationHero } from "@/components/AutomationHero";
import { Eyebrow } from "@/components/ui";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { PaidMediaTrustSection } from "@/components/ClientLogoMarquee";
import { WebDesignHeroAnimation } from "@/components/WebDesignHeroAnimation";
import { MarketingPlanCTA } from "@/components/MarketingPlanCTA";
import { GraphicDesignHomepage } from "@/components/GraphicDesignHomepage";
import { ServiceProcessSection } from "@/components/ServiceProcessSection";

const HERO_CONTENT: Record<Category["key"], { title: string; accent: string; imageAlt: string }> = {
  performance: {
    title: "Hire a Paid Media",
    accent: "Powerhouse.",
    imageAlt: "Creative professional producing content for a paid media campaign",
  },
  creative: {
    title: "Websites built to grow",
    accent: "your business.",
    imageAlt: "Web designer working on a digital experience",
  },
  graphic: {
    title: "Design that makes your brand",
    accent: "impossible to ignore.",
    imageAlt: "Creative designer developing visual campaign artwork",
  },
  automation: {
    title: "Put your marketing",
    accent: "in sync.",
    imageAlt: "Marketing team reviewing connected campaign workflows",
  },
  seo: {
    title: "Be found",
    accent: "when it matters.",
    imageAlt: "Marketing analyst reviewing search and visibility data",
  },
  support: {
    title: "Keep your business",
    accent: "moving forward.",
    imageAlt: "Business team collaborating on day-to-day operations",
  },
};

export default function ServiceCategory({ category }: { category: Category }) {
  const services = servicesIn(category.key);
  const hero = HERO_CONTENT[category.key];
  useSeo(
    `${category.name} — ZERVV`,
    `${category.description} Explore ZERVV's ${category.name.toLowerCase()} services and platforms.`,
  );

  return (
    <>
      {category.key === "graphic" ? (
        <GraphicDesignHomepage category={category} />
      ) : category.key === "automation" ? (
        <AutomationHero description={category.description} />
      ) : (
        <ServiceHero
          category={category.name}
          title={hero.title}
          accent={hero.accent}
          text={category.description}
          image={category.image}
          imageAlt={hero.imageAlt}
          visual={category.key === "creative" ? <WebDesignHeroAnimation /> : undefined}
          platforms={category.key === "creative" ? ["GoHighLevel"] : category.platforms}
          showMeta={category.key !== "creative" && category.key !== "graphic"}
          compactDescription={category.key === "creative"}
        />
      )}

      {category.key === "performance" && <PaidMediaTrustSection />}

      {category.key !== "graphic" && category.why && category.offerings && category.toolsNote && (
        <section className={`${category.key === "creative" ? "pt-16 sm:pt-20" : ""} bg-white pb-20 sm:pb-28`} aria-label={`${category.name} overview and approach`}>
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            {category.key !== "graphic" && (
              <section aria-labelledby={`${category.key}-perspective-heading`} className={`${category.key === "creative" ? "mt-0" : "mt-[clamp(4rem,7vw,6rem)]"} border-b border-ink/10 pb-10 sm:pb-12`}>
                {category.key !== "creative" && <Eyebrow>{category.whyEyebrow ?? "Industry perspective"}</Eyebrow>}
                <h2 id={`${category.key}-perspective-heading`} className={`${category.key === "creative" ? "mt-0" : "mt-4"} font-display text-3xl leading-tight text-ink sm:text-4xl`}>
                  {category.whyHeading ?? "Why design matters"}
                </h2>
                <p className={`mt-4 max-w-3xl leading-relaxed text-deep/75 ${category.key === "creative" ? "text-[20px]" : ""}`}>{category.why}</p>
              </section>
            )}

            <section aria-labelledby={`${category.key}-approach-heading`} className="pt-10 sm:pt-12">
              {category.key !== "creative" && category.key !== "graphic" && <Eyebrow>Our approach</Eyebrow>}
              <h2 id={`${category.key}-approach-heading`} className={`${category.key === "creative" ? "mt-0" : "mt-4"} font-display text-3xl leading-tight text-ink sm:text-4xl`}>
                {category.approachHeading ?? "How we get there"}
              </h2>
              <ul className="mt-5 space-y-3">
                {category.offerings.map((offering) => (
                  <li key={offering.title} className={`flex items-start gap-3 leading-relaxed text-deep/80 ${category.key === "creative" ? "text-[20px]" : ""}`}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                    <span><strong className="font-semibold text-ink">{offering.title}:</strong> {offering.description}</span>
                  </li>
                ))}
              </ul>
              {category.key !== "creative" && (
                <div className="mt-10 border-t border-ink/10 pt-8">
                  <Eyebrow>{category.toolsEyebrow ?? "Production tools"}</Eyebrow>
                  <h3 className="mt-4 font-display text-2xl leading-tight text-ink sm:text-3xl">
                    {category.toolsHeading ?? "Where we create them"}
                  </h3>
                  {category.toolOptions && category.toolsIntro && category.key !== "graphic" ? (
                    <>
                      <p className="mt-4 max-w-3xl leading-relaxed text-deep/75">{category.toolsIntro}</p>
                      <div className="mt-8 space-y-8">
                        {category.toolOptions.map((option) => (
                          <section key={option.name} aria-label={option.name} className="rounded-[24px] border border-ink/10 bg-mint/60 p-6 sm:p-8">
                            <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">
                              <div>
                                <Eyebrow>{option.name}</Eyebrow>
                                <h4 className="mt-4 font-display text-2xl leading-tight text-ink sm:text-3xl">{option.tagline}</h4>
                                <p className="mt-4 leading-relaxed text-deep/75">{option.description}</p>
                              </div>
                              <div>
                                <h5 className="font-semibold text-ink">{option.whyHeading}</h5>
                                <p className="mt-2 leading-relaxed text-deep/75">{option.why}</p>
                                <h5 className="mt-6 font-semibold text-ink">What we deliver</h5>
                                <ul className="mt-3 space-y-3">
                                  {option.deliverables.map((item) => (
                                    <li key={item.title} className="flex items-start gap-3 leading-relaxed text-deep/80">
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                                      <span><strong className="font-semibold text-ink">{item.title}:</strong> {item.description}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </section>
                        ))}
                      </div>
                      <p className="mt-5 max-w-3xl leading-relaxed text-deep/75">{category.toolsNote}</p>
                    </>
                  ) : category.key !== "graphic" ? (
                    <p className="mt-4 max-w-3xl leading-relaxed text-deep/75">
                      We use industry-standard tools to deliver professional, print-ready and platform-ready files: {category.platforms.join(", ")}. {category.toolsNote}
                    </p>
                  ) : null}
                </div>
              )}
            </section>
          </div>
        </section>
      )}

      {category.key === "automation" && (
        <section className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <div className="border-b border-ink/10 pb-10 sm:pb-12">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                Why AI and automation matter now
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/75">
                Customers expect instant replies, personalised messages and seamless experiences around the clock. Meanwhile, most teams still spend hours copying data between tools, chasing follow-ups and answering the same questions. AI has made it possible for businesses of any size to automate these tasks affordably. Companies that adopt it now move faster, spend less and serve customers better than those that wait.
              </p>
            </div>

            <div className="pt-10 sm:pt-12">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">How we get there</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {category.howTo.map((item, index) => {
                  const descriptions = [
                    "ZERVV uses AI to produce more content, personalise every message and improve ad results without growing your team.",
                    "Connect your tools and automate repetitive workflows, from lead capture to reporting.",
                    "Deploy smart assistants that answer enquiries, qualify leads and book appointments 24/7.",
                    "Tailored AI solutions built around the workflows of your industry.",
                  ];
                  return (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className="group rounded-[24px] border border-ink/10 bg-mint/60 p-6 transition-colors hover:bg-mint sm:p-7"
                    >
                      <h3 className="font-display text-2xl text-ink">{item.name}</h3>
                      <p className="mt-3 leading-relaxed text-deep/75">{descriptions[index]}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-deep">
                        Explore service <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 border-t border-ink/10 pt-10 sm:mt-14 sm:pt-12">
              <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">Where we build them</h2>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/75">
                We build on proven platforms that connect with the tools you already use: Zapier, GoHighLevel, HubSpot and Klaviyo / Instantly. Every solution is tested, documented and handed over with training, so your team stays in control.
              </p>
              <div className="mt-8 grid max-w-2xl gap-4">
                {[
                  { name: "Klaviyo / Instantly", details: "Customer email and SMS flows, personalized outreach and organized reply management." },
                ].map((platform) => (
                  <Link
                    key={platform.name}
                    to={`/platforms/${platformPageSlug(category.key, platform.name)}`}
                    className="group rounded-[24px] border border-ink/10 bg-mint/50 p-6 transition-colors hover:bg-mint sm:p-7"
                  >
                    <h3 className="font-display text-2xl text-ink">{platform.name}</h3>
                    <p className="mt-3 leading-relaxed text-deep/75">{platform.details}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-deep">
                      Explore {platform.name}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {category.key !== "graphic" && category.key !== "creative" && category.key !== "automation" && (
        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <Eyebrow>Specialist services</Eyebrow>
                <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[1.05]">
                  The right services
                  <span className="accent-mark"> for your next move.</span>
                </h2>
              </div>
              <p className="max-w-lg text-lg leading-relaxed text-deep/70">
                Explore focused ways ZERVV can help you make progress in {category.name.toLowerCase()}.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
              {services.map((service, index) => (
                <ServiceCard key={service.slug} s={service} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(category.key === "creative" || category.key === "graphic") && <ServiceProcessSection />}
      {category.key === "automation" ? (
        <MarketingPlanCTA
          title={"Get your free\nAI & Automation *plan.*"}
          text="Book a free strategy call with a ZERVV specialist. We'll review your current tools and workflows, then give you a practical AI and automation plan you can act on, whether you work with us or not."
        />
      ) : (category.key === "creative" || category.key === "graphic") && (
        <MarketingPlanCTA
          title={category.key === "creative"
            ? "Get your free\nwebsite *quote.*"
            : "Get Your Free\nCreative *Growth Plan.*"}
          text={category.key === "creative"
            ? "Tell us about your website goals and get a clear, tailored quote from a ZERVV specialist."
            : undefined}
        />
      )}
      {category.key !== "creative" && category.key !== "graphic" && category.key !== "automation" && <CTASection />}
    </>
  );
}
