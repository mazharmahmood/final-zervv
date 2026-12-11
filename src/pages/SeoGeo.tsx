import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui";
import { PageHero, CTASection } from "@/components/Sections";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { SeoGeoOrbitAnimation } from "@/components/SeoGeoOrbitAnimation";

const VISIBILITY_ITEMS = [
  {
    title: "Your current position",
    text: "We test the real questions your buyers ask and show where your brand appears and where it's missing.",
  },
  {
    title: "The sources AI trusts",
    text: "We identify the websites, directories, reviews and articles that AI answers are built from in your niche.",
  },
  {
    title: "Your action list",
    text: "A clear list of the pages, mentions and fixes that will put your brand into the answer.",
  },
];

const HOW_AI_CHOOSES = [
  {
    number: "01",
    title: "AI relies on a small set of trusted sources",
    text: "For each question, AI tools pull from only a handful of pages. We make sure your brand is featured, and described accurately, on the pages that matter most in your industry.",
  },
  {
    number: "02",
    title: "Brand clarity beats keyword stuffing",
    text: "AI needs to understand exactly who you are and what you do. Consistent business information, structured data, strong reviews and trusted third-party mentions make your brand easy to recognise and recommend.",
  },
  {
    number: "03",
    title: "Strong SEO is still the foundation",
    text: "Fast, mobile-friendly, well-structured websites with quality content and authority rank higher on Google and are more likely to be cited by AI. We fix the technical basics first, then build on them.",
  },
];

const TRACKING_ITEMS = [
  { title: "AI prompt tracking", text: "Buyer questions for your services and locations, tested every month." },
  { title: "Citation monitoring", text: "Which sources mention you and your competitors, and where new opportunities exist." },
  { title: "Google performance", text: "Keyword rankings, organic traffic and Google Business Profile insights." },
  { title: "Leads & revenue", text: "Enquiries, calls and sales generated from organic search and AI referrals." },
];

const TIMELINE = [
  { period: "Week 1–2", phase: "Audit", text: "AI visibility check, competitor analysis, keyword research and full technical SEO audit" },
  { period: "Week 3–6", phase: "Foundation", text: "Technical fixes, site speed, schema markup, Google Business Profile optimisation and first priority pages" },
  { period: "Month 2–3", phase: "Create & Earn", text: "Answer-focused content, backlinks and mentions on trusted sources, review generation" },
  { period: "Month 3+", phase: "Measure & Grow", text: "Monthly share-of-answer report, new keywords, new locations and new languages" },
];

export default function SeoGeo() {
  useSeo(
    "SEO & GEO — ZERVV",
    "Get found on Google and recommended by AI. ZERVV improves SEO and generative engine visibility across search, ChatGPT, Perplexity and Gemini.",
  );

  return (
    <>
      <PageHero
        eyebrow="SEO & GEO"
        title={"Get found on Google.\n*Get recommended by AI.*"}
        text="Your customers no longer just search, they ask. ZERVV makes sure your brand shows up when they ask Google, ChatGPT, Perplexity or Gemini who to trust, in every market you serve."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "SEO & GEO" }]}
        visual={<SeoGeoOrbitAnimation />}
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/contact" variant="volt">Get a Free AI Visibility Check</Button>
          <Button to="/contact" variant="ghost">Get in Touch</Button>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div data-fade>
              <h2 className="mt-5 max-w-xl text-[clamp(2.4rem,4.5vw,4.7rem)] leading-[1.02] tracking-[-0.04em]">
                Is AI recommending <span className="accent-mark">you or your competitors?</span>
              </h2>
            </div>
            <div className="lg:mt-5" data-fade>
              <p className="text-[clamp(1.125rem,1.45vw,1.375rem)] leading-[1.65] text-deep/75">
                Open ChatGPT or Google's AI Mode and type the question your customers ask, such as <strong className="text-ink">"Who is the best [your service] in [your city]?"</strong> Look at which brands get named. If yours isn't one of them, those customers are being sent straight to your competitors, and you never even see the lost lead.
              </p>
              <p className="mt-6 text-[clamp(1.125rem,1.45vw,1.375rem)] font-medium leading-[1.55] text-ink">
                That's why we start every project with a free AI visibility check.
              </p>
            </div>
          </div>

          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-3" data-stagger>
            {VISIBILITY_ITEMS.map((item, index) => (
              <article key={item.title} className="flex h-full flex-col rounded-[24px] border border-ink/10 bg-lavender p-7 transition-transform duration-500 sm:p-8">
                <span className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-volt text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-volt">
                  0{index + 1}
                </span>
                <h3 className="mt-8 min-h-[58px] text-2xl leading-tight">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-deep/70">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl" data-fade>
            <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,4.7rem)] leading-[1.03]">
              Google rankings still matter. <span className="text-volt">AI adds a new layer.</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-aqua/70">
              Our SEO & GEO work covers the three things that decide whether you get recommended.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
            {HOW_AI_CHOOSES.map((item) => (
              <article
                key={item.number}
                className="flex h-full flex-col rounded-[24px] border border-white/10 bg-ink p-7 transition-all duration-500 hover:-translate-y-2 hover:border-volt/40 hover:shadow-[0_20px_60px_-24px_rgba(31,230,7,0.28)] sm:rounded-[28px] sm:p-9"
              >
                <span className="font-display text-5xl text-volt/80">{item.number}</span>
                <h3 className="mt-10 min-h-[58px] max-w-sm text-2xl leading-tight">{item.title}</h3>
                <p className="mt-5 leading-relaxed text-aqua/65">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mint py-16 text-ink sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div data-fade>
            <h2 className="text-[clamp(2.35rem,3.1vw,3.75rem)] leading-[1.04] tracking-[-0.035em]">
              We track AI visibility, <span className="accent-mark">not just rankings.</span>
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/75">
              Rankings alone no longer tell the full story. We measure how often AI tools recommend your brand compared with competitors. You get one clear monthly report that connects visibility to real business results.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-12" data-stagger>
            {TRACKING_ITEMS.map(({ title, text }) => (
              <article key={title} className="py-2">
                <CheckCheck size={30} strokeWidth={1.7} className="text-ink" aria-hidden="true" />
                <h3 className="mt-8 max-w-md text-[clamp(1.35rem,1.45vw,1.75rem)] leading-[1.2] tracking-[-0.02em]">
                  {title}
                </h3>
                <p className="mt-3 max-w-sm text-[clamp(1rem,1.08vw,1.25rem)] leading-[1.5] tracking-[-0.01em]">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <h2 className="mt-5 max-w-4xl text-[2rem] leading-[1.1] sm:text-5xl" data-split>
            Your first 90 days with us
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-deep/70 sm:text-lg">
            A clear SEO and GEO program that starts with an audit, builds the technical and content foundation, earns stronger signals, and turns visibility into growth.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/contact" variant="dark">Free Strategy Call</Button>
            <Button to="/contact" variant="outline-dark">Get in touch</Button>
          </div>

          <div className="mt-14 grid items-center gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4" data-stagger>
            {TIMELINE.map((phase, index) => (
              <article
                key={phase.period}
                className={`group relative mx-auto flex aspect-square w-full max-w-[330px] flex-col items-center justify-center rounded-full border-2 border-deep/35 bg-white px-7 text-center transition-colors duration-500 hover:border-volt lg:max-w-none lg:px-8 ${index === 0 ? "hover:bg-volt/35" : index === 1 ? "hover:bg-volt/55" : index === 2 ? "hover:bg-volt/75" : "hover:bg-volt"}`}
              >
                <p className="text-sm text-deep/60 transition-colors group-hover:text-ink/70">{phase.period}</p>
                <h3 className="mt-14 text-xl font-medium text-ink sm:text-2xl">{phase.phase}</h3>
                <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-deep/70 transition-colors group-hover:text-ink/80 sm:text-base">{phase.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={"Get your free\nSEO & GEO *plan.*"}
        text="Book a free strategy call with a ZERVV specialist. We'll review your current visibility and give you a practical plan you can act on, whether you work with us or not."
        animate
      />

      <Link to="/contact" aria-label="Get a free AI visibility check" className="sr-only focus:not-sr-only">
        Get a free AI visibility check
      </Link>
    </>
  );
}
