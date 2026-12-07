import { useSeo } from "@/lib/seo";
import { FAQS, IMG, STATS } from "@/data/site";
import { CTASection, PageHero } from "@/components/Sections";
import { BrandImage, Button, Eyebrow, RollingNumber, SectionHeading, SplitText } from "@/components/ui";
import { FaqList } from "@/components/Cards";
import { TeamSection } from "@/components/Team";
import { LOGO } from "@/components/Logo";
import { Process, WhyZervv } from "./Home";
import { Compass, Eye, Handshake, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

const VALUES = [
  { icon: Sparkles, title: "Proactive", text: "Tech-savvy self-starters who anticipate needs instead of waiting for instructions." },
  { icon: Eye, title: "Transparent", text: "Clear goals, honest reporting and regular updates — you always know where things stand." },
  { icon: Compass, title: "Strategic", text: "Every action is tied to a plan, and every plan is tied to measurable business outcomes." },
  { icon: Handshake, title: "Flexible", text: "Engagements that adapt to your size, budget and pace — and scale as you grow." },
];

export default function About() {
  useSeo("About ZERVV — Where Service Meets Perfection", "ZERVV is a results-driven digital marketing and business support agency helping businesses grow and scale with fully managed, flexible solutions.");
  return (
    <>
      <PageHero
        eyebrow="About ZERVV"
        title={"Where service\nmeets *perfection.*"}
        text="We're a results-driven digital marketing and business support agency dedicated to helping businesses grow and scale."
        crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
        image={IMG.meeting}
      />

      {/* Story */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:px-10">
          <div>
            <Eyebrow>Our Story</Eyebrow>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <BrandImage src={IMG.agency} alt="Strategy session" className="aspect-[3/4] rounded-[24px]" reveal="up" />
              <BrandImage src={IMG.founder} alt="Business owner working" className="mt-12 aspect-[3/4] rounded-[24px]" reveal="up" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-display text-[1.75rem] leading-[1.3] text-ink sm:text-[2.25rem]" data-scrub-text>
              <SplitText
                mode="plain"
                accentClass="accent-mark"
                text="We partner businesses with proactive, tech-savvy people and proven growth systems. With no messy hiring process or long-term commitments, our *fully managed* solutions get you up and running fast — and are designed to *grow* with you."
              />
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2" data-stagger>
              <div className="rounded-[24px] bg-mint p-7">
                <p className="eyebrow text-[0.6rem] text-deep/60">Our mission</p>
                <p className="mt-4 text-lg text-ink">Provide efficient, cost-effective solutions that make every business stand out and perform better online.</p>
              </div>
              <div className="rounded-[24px] bg-aqua p-7">
                <p className="eyebrow text-[0.6rem] text-deep/60">Our vision</p>
                <p className="mt-4 text-lg text-ink">Be the growth partner ambitious businesses trust to move faster — with service that meets perfection.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden bg-deep py-20 text-white">
        <div className="grid-lines absolute inset-0" />
        <img src={LOGO.emblem} alt="" className="absolute -left-10 top-1/2 h-72 w-auto -translate-y-1/2 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 sm:grid-cols-3 sm:px-8 lg:px-10">
          {STATS.map((s, i) => (
            <div key={s.label} className={cn("border-white/10 sm:pl-10", i > 0 && "sm:border-l")} data-fade data-delay={i * 0.1}>
              <p className="font-display text-6xl lg:text-7xl">
                <RollingNumber value={s.value} suffix={s.suffix} />
              </p>
              <p className="eyebrow mt-4 text-[0.62rem] text-aqua/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-lavender py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Our Values" title="Principles behind *every* project." />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {VALUES.map((v) => (
              <div key={v.title} className="group rounded-[28px] bg-white p-8 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mint text-deep transition-colors duration-500 group-hover:bg-volt group-hover:text-ink">
                  <v.icon size={22} />
                </span>
                <h3 className="mt-10 text-2xl text-ink">{v.title}</h3>
                <p className="mt-3 text-deep/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <WhyZervv />
      <Process />

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <div>
            <SectionHeading eyebrow="FAQs" title="Questions, *answered.*" />
            <div className="mt-8" data-fade>
              <Button to="/contact" variant="dark">Ask us anything</Button>
            </div>
          </div>
          <FaqList items={FAQS} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
