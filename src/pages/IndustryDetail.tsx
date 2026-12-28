import { ArrowRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { IMG, INDUSTRIES, serviceBySlug, type Industry } from "@/data/site";
import { INDUSTRY_ICONS } from "@/components/icons";
import { IndustryServicesSection } from "@/components/IndustryServicesSection";
import { PaidMediaConsultationCTA } from "@/components/PaidMediaConsultationCTA";
import { Button } from "@/components/ui";
import stangRealEstateLogo from "@/assets/industries/stang-real-estate.png";
import flagRentLogo from "@/assets/industries/real-estate/flag-rent.png";
import startToFinishBrandLogo from "@/assets/industries/real-estate/start-2-finish-brand-deck.png";
import uDivineEnterprisesLogo from "@/assets/industries/logistics/u-divine-enterprises.jpg";
import healthcareProviderMark from "@/assets/industries/healthcare/healthcare-provider-mark-white.webp";
import wellnessEmblem from "@/assets/industries/healthcare/wellness-emblem.png";
import advisorShareCompliance from "@/assets/industries/healthcare/advisor-share-compliance.avif";
import hshCareLogo from "@/assets/industries/healthcare/hsh-care.jpg";
import martinOrthopedicLogo from "@/assets/industries/healthcare/martin-orthopedic-wellness-white.png";
import lifeSaversLogo from "@/assets/industries/healthcare/life-savers-first-aid.webp";
import ecommerceBrandLogo from "@/assets/industries/ecommerce/ecommerce-brand.svg";
import ninayuunLogo from "@/assets/industries/ecommerce/ninayuun.svg";
import theVintageLogo from "@/assets/industries/ecommerce/the-vintage-cocktail-lounge.webp";
import saasBrandLogo from "@/assets/industries/saas-technology/saas-brand.webp";
import saasBrandWordmark from "@/assets/industries/saas-technology/saas-brand-wordmark.svg";
import kobuSmartLogo from "@/assets/industries/saas-technology/kobu-smart.png";
import ubuildiqsLogo from "@/assets/industries/saas-technology/ubuildiqs.png";
import baebebopCleanLogo from "@/assets/industries/professional-services/baebebop-clean.png";
import infinityMarkLogo from "@/assets/industries/professional-services/infinity-mark.webp";
import divorceCoachLogo from "@/assets/industries/professional-services/find-a-divorce-coach.png";
import devmontLogo from "@/assets/industries/marketing-agencies/devmont.svg";
import kinesisMediaLogo from "@/assets/industries/marketing-agencies/kinesis-media-gold.png";
import roiProsLogo from "@/assets/industries/marketing-agencies/roi-pros.svg";
import missDaisysDaycareLogo from "@/assets/industries/education/miss-daisys-daycare.png";
import imprintEducationLogo from "@/assets/industries/education/imprint-education.webp";
import easySparrowLogo from "@/assets/industries/education/easy-sparrow.webp";
import k12SmartEnrichmentLogo from "@/assets/industries/education/k12-smart-enrichment.webp";
import serenityMentoringLogo from "@/assets/industries/education/serenity-mentoring.png";
import nubiansQueenLogo from "@/assets/industries/startups-small-businesses/nubians-queen-crown-and-glory.jpeg";
import hiveFoodsGroupLogo from "@/assets/industries/food-beverage/hive-foods-group.webp";
import brassLineSeasoningsLogo from "@/assets/industries/food-beverage/brass-line-seasonings.png";
import gueyeAndCompanyLogo from "@/assets/industries/consulting-firms/gueye-and-company.avif";

export default function IndustryDetail({ industry }: { industry: Industry }) {
  useSeo(`${industry.name} Marketing & Support`, `${industry.tagline} ${industry.description}`);
  const Icon = INDUSTRY_ICONS[industry.slug];
  const realEstateClients = [
    {
      name: "Stang Real Estate",
      image: stangRealEstateLogo,
      imageFilter: "brightness(0) saturate(100%) invert(13%) sepia(32%) saturate(1649%) hue-rotate(177deg) brightness(92%) contrast(95%)",
      description: "Your Trusted Real Estate Partner",
      logoBackground: "bg-white",
    },
    {
      name: "Start 2 Finish",
      image: startToFinishBrandLogo,
      imageFilter: "none",
      description: "A smoother property journey.",
      logoBackground: "bg-white",
    },
    {
      name: "FlagrEnt",
      image: flagRentLogo,
      imageFilter: "none",
      description: "A simpler way to find your next rental.",
      logoBackground: "bg-[#09272B]",
    },
  ];
  const healthcareClients = [
    {
      name: "Healthcare partner",
      image: healthcareProviderMark,
      description: "Care for a healthier future.",
      logoBackground: "bg-[#0C5264]",
    },
    {
      name: "Wellness partner",
      image: wellnessEmblem,
      description: "Wellness for body and mind.",
      logoBackground: "bg-white",
      textColor: "text-[#35104F]",
      logoClass: "mix-blend-multiply",
    },
    {
      name: "AdvisorShare Medicare Partners",
      image: advisorShareCompliance,
      description: "Medicare guidance you can trust.",
      logoBackground: "bg-[#294B53]",
    },
    {
      name: "HSH Care",
      image: hshCareLogo,
      description: "Compassionate Care. Healthier Living.",
      logoBackground: "bg-white",
    },
    {
      name: "Martin Orthopedic Wellness",
      image: martinOrthopedicLogo,
      description: "Movement, recovery, confidence.",
      logoBackground: "bg-[#355E78]",
    },
    {
      name: "Life Savers First Aid & CPR",
      image: lifeSaversLogo,
      description: "First aid and CPR training.",
      logoBackground: "bg-white",
      textColor: "text-[#15364B]",
      logoClass: "mix-blend-multiply",
    },
  ];
  const ecommerceClients = [
    {
      name: "Wizbay",
      image: ecommerceBrandLogo,
      description: "Distinctive branding for modern retail.",
      logoBackground: "bg-white",
    },
    {
      name: "Ninayuun",
      image: ninayuunLogo,
      description: "A memorable identity for consumer brands.",
      logoBackground: "bg-white",
    },
    {
      name: "The Vintage Cocktail Lounge",
      image: theVintageLogo,
      description: "Timeless Flavors. Unforgettable Experiences.",
      logoBackground: "bg-black",
    },
  ];
  const saasClients = [
    {
      name: "Technology partner",
      image: saasBrandLogo,
      description: "Better software performance.",
      logoBackground: "bg-white",
    },
    {
      name: "Digital partner",
      image: saasBrandWordmark,
      description: "Workflows, made simpler.",
      logoBackground: "bg-[#17153C]",
    },
    {
      name: "Kobu Smart",
      image: kobuSmartLogo,
      description: "IT solutions, made simple.",
      logoBackground: "bg-white",
    },
    {
      name: "UBuildIQS",
      image: ubuildiqsLogo,
      description: "Build smarter. Spend wiser.",
      logoBackground: "bg-[#08090A]",
    },
  ];
  const professionalServiceClients = [
    {
      name: "Baebebop:clean",
      image: baebebopCleanLogo,
      description: "Neonatal care and recovery at home.",
      logoBackground: "bg-white",
    },
    {
      name: "Professional services partner",
      image: infinityMarkLogo,
      description: "Support from start to finish.",
      logoBackground: "bg-white",
    },
    {
      name: "Find a Divorce Coach",
      image: divorceCoachLogo,
      description: "Search with confidence.",
      logoBackground: "bg-white",
    },
  ];
  const marketingAgencyClients = [
    {
      name: "Devmont",
      image: devmontLogo,
      description: "Creative marketing for growing brands.",
      logoBackground: "bg-[#1B2638]",
    },
    {
      name: "Kinesis Media",
      image: kinesisMediaLogo,
      description: "Media strategy that moves your brand.",
      logoBackground: "bg-[#171717]",
    },
    {
      name: "ROI Pros",
      image: roiProsLogo,
      description: "ROI-focused campaigns and growth.",
      logoBackground: "bg-[#15232B]",
    },
  ];
  const educationClients = [
    {
      name: "Miss Daisy's Darlings",
      image: missDaisysDaycareLogo,
      description: "Early learning & development center.",
      logoBackground: "bg-[#F2F1D4]",
    },
    {
      name: "SMART",
      image: imprintEducationLogo,
      description: "Enrichment for curious young minds.",
      logoBackground: "bg-white",
    },
    {
      name: "Easy Spelling",
      image: easySparrowLogo,
      description: "Spelling support for confident learners.",
      logoBackground: "bg-white",
    },
    {
      name: "K-12 Smart Enrichment",
      image: k12SmartEnrichmentLogo,
      description: "Enrichment for K–12 learners.",
      logoBackground: "bg-white",
    },
    {
      name: "Serenity Mentoring",
      image: serenityMentoringLogo,
      description: "Inspiring confidence and leadership.",
      logoBackground: "bg-white",
    },
  ];
  const startupClients = [
    {
      name: "Nubians Queen Crown and Glory",
      image: nubiansQueenLogo,
      description: "Sisters in the fight.",
      logoBackground: "bg-[#F5EDFF]",
    },
  ];
  const foodBeverageClients = [
    {
      name: "Hive Foods Group",
      image: hiveFoodsGroupLogo,
      description: "Bringing people together through food.",
      logoBackground: "bg-[#171717]",
    },
    {
      name: "Brass Line Seasonings",
      image: brassLineSeasoningsLogo,
      description: "Bold flavors. Rich heritage. Seasoned to celebrate.",
      logoBackground: "bg-[#080808]",
    },
  ];
  const consultingClients = [
    {
      name: "Gueye & Company",
      image: gueyeAndCompanyLogo,
      description: "Strategic guidance for confident decisions.",
      logoBackground: "bg-white",
    },
  ];
  const logisticsClients = [
    {
      name: "U-Divine Enterprises",
      image: uDivineEnterprisesLogo,
      description: "Empowering Growth Through Excellence",
      logoBackground: "bg-white",
    },
  ];
  const services = industry.services.flatMap((slug) => {
    if (slug === "web-design-development") {
      return [{
        slug,
        name: "Web Design & Development",
        tagline: "Fast, scalable websites engineered to convert.",
        image: IMG.webDesign,
        iconSlug: "web-design-development",
      }];
    }
    const service = serviceBySlug(slug);
    return service ? [{ ...service, iconSlug: service.slug }] : [];
  });
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <section
        className="grain relative overflow-hidden bg-deep pt-20 pb-[8rem] text-white sm:pt-24 sm:pb-[12rem] lg:pb-[clamp(16rem,18vw,20rem)]"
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
              <h1 className="max-w-4xl text-[40px] leading-[1.04] sm:text-[52px] lg:text-[64px]">
                {industry.heroTitle ?? `Digital growth for the ${industry.name} industry`}
              </h1>
            </div>
            <div className="flex flex-wrap gap-3 lg:pb-1">
              <Button to="/contact" variant="volt">Free Strategy Call</Button>
              <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
            </div>
          </div>

          <p className="mt-8 mb-8 max-w-3xl text-[18px] leading-relaxed text-aqua/80">{industry.tagline}</p>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-28">
        <div className="relative z-10 mx-auto -mt-[8rem] max-w-[1440px] px-5 sm:-mt-[12rem] sm:px-8 lg:-mt-[clamp(16rem,18vw,20rem)] lg:px-10">
          <img
            src={industry.image}
            alt={`${industry.name} industry`}
            loading="eager"
            className="aspect-[16/8] w-full rounded-[20px] object-cover shadow-[0_30px_90px_-28px_rgba(0,0,0,0.65)] sm:aspect-[7/3] sm:rounded-[28px]"
          />
        </div>
        <div className="mx-auto w-full max-w-[1080px] px-5 text-left sm:px-8">
          <section aria-labelledby="industry-landscape-heading" className="mt-[clamp(4rem,7vw,6rem)] border-b border-ink/10 pb-10 sm:pb-12">
            <h2 id="industry-landscape-heading" className="font-display text-[40px] leading-tight text-ink sm:text-[56px]">
              Landscape &amp; trends
            </h2>
            <p className="mt-4 max-w-3xl text-[18px] leading-relaxed text-deep/75">{industry.description}</p>
          </section>

          <section aria-labelledby="industry-help-heading" className="pt-10 sm:pt-12">
            <h2 id="industry-help-heading" className="font-display text-[40px] leading-tight text-ink sm:text-[56px]">
              How we can help you
            </h2>
            <p className="mt-4 max-w-3xl text-[18px] leading-relaxed text-deep/75">
              {industry.helpText ?? `We shape marketing and support around the realities of ${industry.name.toLowerCase()}—connecting the right services to your goals and the challenges your team needs to solve.`}
            </p>
            <ul className="mt-5 space-y-3">
              {industry.solutions
                ? industry.solutions.map((solution) => (
                    <li key={solution.title} className="flex items-start gap-3 text-[18px] leading-relaxed text-deep/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                      <span><strong className="font-semibold text-ink">{solution.title}:</strong> {solution.description}</span>
                    </li>
                  ))
                : industry.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-3 text-[18px] leading-relaxed text-deep/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                      {challenge}
                    </li>
                  ))}
            </ul>
          </section>
        </div>
      </section>

      {industry.slug === "real-estate" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {realEstateClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[190px] overflow-hidden rounded-[16px] sm:h-[220px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      style={{ filter: client.imageFilter }}
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 min-h-5 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "healthcare" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {healthcareClients.map((client, index) => (
                <article
                  key={client.name}
                  className={`group rounded-[24px] bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-6 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none ${client.textColor ?? ""}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`relative h-[170px] overflow-hidden rounded-[16px] sm:h-[190px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none ${client.logoClass ?? ""}`}
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "ecommerce-retail" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ecommerceClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[190px] overflow-hidden rounded-[16px] sm:h-[220px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 min-h-5 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "saas-technology" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {saasClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-6 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`relative h-[170px] overflow-hidden rounded-[16px] sm:h-[190px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "professional-services" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {professionalServiceClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[240px] overflow-hidden rounded-[16px] bg-white sm:h-[260px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "marketing-agencies" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {marketingAgencyClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-6 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`relative h-[170px] overflow-hidden rounded-[16px] sm:h-[190px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "education" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {educationClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] border border-white/10 bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-6 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`relative h-[170px] overflow-hidden rounded-[16px] sm:h-[190px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 min-h-5 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "startups-small-businesses" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {startupClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] border border-white/10 bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[520px] sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[220px] overflow-hidden rounded-[16px] sm:h-[260px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "food-beverage" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {foodBeverageClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] border border-white/10 bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[220px] overflow-hidden rounded-[16px] sm:h-[260px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "consulting-firms" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {consultingClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] border border-white/10 bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[520px] sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[220px] overflow-hidden rounded-[16px] sm:h-[260px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {industry.slug === "logistics" && (
        <section className="bg-deep py-16 sm:py-20" aria-labelledby="industry-clients-heading">
          <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
            <h2 id="industry-clients-heading" className="font-display text-[36px] leading-tight text-white sm:text-[48px]">
              Companies We&apos;ve Worked With
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {logisticsClients.map((client, index) => (
                <article
                  key={client.name}
                  className="group rounded-[24px] border border-white/10 bg-white p-5 text-ink shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[520px] sm:p-7 animate-[fadeIn_0.8s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={`relative h-[220px] overflow-hidden rounded-[16px] sm:h-[260px] ${client.logoBackground}`}>
                    <img
                      src={client.image}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-4 border-t border-current/15 pt-4 text-sm font-medium">{client.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <IndustryServicesSection industry={industry} services={services} />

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

      <PaidMediaConsultationCTA />
    </>
  );
}
