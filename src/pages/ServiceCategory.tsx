import type { Category } from "@/data/site";
import { servicesIn } from "@/data/site";
import { CTASection } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { ServiceHero } from "@/components/ServiceHero";
import { Eyebrow } from "@/components/ui";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";

const HERO_CONTENT: Record<Category["key"], { title: string; accent: string; imageAlt: string }> = {
  performance: {
    title: "Hire a Paid Media",
    accent: "Powerhouse.",
    imageAlt: "Creative professional producing content for a paid media campaign",
  },
  creative: {
    title: "Build digital experiences",
    accent: "that move people.",
    imageAlt: "Web designer working on a digital experience",
  },
  graphic: {
    title: "Make your brand",
    accent: "impossible to miss.",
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
      <ServiceHero
        category={category.name}
        title={hero.title}
        accent={hero.accent}
        text={category.description}
        image={category.image}
        imageAlt={hero.imageAlt}
        platforms={category.platforms}
      />

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Specialist services</Eyebrow>
              <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[1.05]">
                The right expertise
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

      <CTASection />
    </>
  );
}
