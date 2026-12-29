import { useEffect, useState, type MouseEvent } from "react";
import { ChevronDown, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/pages/CompanyPlaceholder";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui";
import { PHOTO_AWAIS } from "@/assets/team/photos";
import NotFound from "@/pages/NotFound";
import { scrollToId } from "@/lib/scroll";

const LEAD_GENERATION_TOC = [
  { id: "define-your-ideal-customer-profile", label: "1. Define your ideal customer profile" },
  { id: "use-ai-powered-lead-generation", label: "2. Use AI-powered lead generation" },
  { id: "build-relationships-through-linkedin", label: "3. Build relationships through LinkedIn" },
  { id: "invest-in-seo-and-ai-search", label: "4. Invest in SEO and AI search visibility" },
  { id: "personalize-cold-email-outreach", label: "5. Personalize cold email outreach" },
  { id: "automate-lead-management", label: "6. Automate lead management with CRM" },
  { id: "use-lead-magnets-and-landing-pages", label: "7. Use lead magnets and landing pages" },
  { id: "combine-inbound-and-outbound", label: "8. Combine inbound and outbound" },
  { id: "generate-referrals-and-trust", label: "9. Generate referrals and build trust" },
  { id: "measure-what-matters", label: "10. Measure what matters" },
  { id: "build-a-better-sales-pipeline", label: "Build a better sales pipeline" },
];

const GENERIC_TOC = [
  { id: "build-around-a-clear-objective", label: "Build around a clear objective" },
  { id: "create-a-repeatable-system", label: "Create a repeatable system" },
  { id: "measure-refine-and-improve", label: "Measure, refine, and improve" },
];

type TocItem = { id: string; label: string };

function TableOfContents({ items, activeId }: { items: TocItem[]; activeId: string }) {
  return (
    <details className="blog-toc group rounded-[18px] border border-ink/10 bg-white lg:sticky lg:top-28 lg:rounded-none lg:border-0 lg:bg-transparent" open>
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-bold text-ink lg:pointer-events-none lg:px-0 lg:pb-4 lg:pt-0">
        Contents
        <ChevronDown size={18} className="transition-transform group-open:rotate-180 lg:hidden" />
      </summary>
      <nav aria-label="Table of contents" className="border-t border-ink/10 px-5 pb-5 pt-2 lg:border-l lg:border-t-0 lg:border-ink/12 lg:px-0 lg:py-1 lg:pl-5">
        <ol className="space-y-1">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  event.preventDefault();
                  scrollToId(item.id, true);
                }}
                className={`block border-l-2 py-2 pl-3 text-sm leading-snug transition-colors ${
                  activeId === item.id
                    ? "border-volt font-semibold text-ink"
                    : "border-transparent text-ink/55 hover:border-ink/20 hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

export default function BlogArticle({ slug }: { slug: string }) {
  const [activeId, setActiveId] = useState("");
  const legacyLeadSlug = "proven-lead-generation-strategies-2027";
  const leadSlug = "lead-generation-strategies-2027";
  const resolvedSlug = slug === legacyLeadSlug ? leadSlug : slug;
  const postIndex = BLOG_POSTS.findIndex((post) => post.slug === resolvedSlug);
  const post = BLOG_POSTS[postIndex];

  if (!post) return <NotFound />;

  const isLeadArticle = post.slug === leadSlug;
  useSeo(
    isLeadArticle ? "10 Proven Lead Generation Strategies for 2027" : `${post.title} — ZERVV Blog`,
    isLeadArticle
      ? "Discover 12 proven lead generation strategies for 2027. Learn how AI, SEO, LinkedIn, email outreach and CRM automation can attract qualified leads."
      : post.description,
    isLeadArticle
      ? { exactTitle: true, keyword: "lead generation strategies", author: "ZERVV", category: "Business Growth & Marketing" }
      : undefined,
  );

  const tocItems = isLeadArticle ? LEAD_GENERATION_TOC : GENERIC_TOC;

  useEffect(() => {
    if (slug === legacyLeadSlug) {
      window.history.replaceState(null, "", `/blog/${leadSlug}`);
    }
    const sections = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    setActiveId(sections[0].id);
    return () => observer.disconnect();
  }, [slug, tocItems]);

  return (
    <div className="blog-article-page bg-white text-ink">
      <div className="blog-hero-grid">
        <div className="blog-hero-grid__background grain" aria-hidden="true">
          <div className="grid-lines absolute inset-0" />
          <div className="pointer-events-none absolute -right-24 -top-32 h-[520px] w-[520px] rounded-full bg-volt/[0.10] blur-[140px]" />
        </div>

        <div className="blog-hero-grid__text relative z-10 text-white">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-aqua/65 sm:text-sm">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/25">/</span>
            <Link to="/blog" className="ulink hover:text-white">Blog</Link>
            <span className="text-white/25">/</span>
            <span className="max-w-[220px] truncate text-volt sm:max-w-none">{post.title}</span>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-volt/50 bg-volt/10 px-3 py-1.5 text-xs font-bold text-volt">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-2 text-xs text-aqua/65">
              <Clock size={13} /> 6-7 min read
            </span>
          </div>

          <h1
            data-hero
            className={`mt-7 max-w-[820px] leading-[1.05] tracking-[-0.055em] text-white ${
              isLeadArticle
                ? "text-[64px] max-lg:text-[clamp(3rem,8vw,64px)] max-sm:text-[40px]"
                : "text-[clamp(2.75rem,7.2vw,7rem)]"
            }`}
          >
            <span className="sw"><span className="sw-i">{post.title}</span></span>
          </h1>

          <div className="mt-10 border-t border-white/20 pt-8" data-hero-fade>
            <p className="max-w-[1133px] text-[18px] leading-[1.55] text-aqua/82">
              {isLeadArticle
                ? "Generating leads is not about collecting thousands of email addresses or sending endless sales messages. It is about reaching the right people, understanding their challenges, and offering a solution when they need it."
                : post.description}
            </p>
          </div>
        </div>

        <div className="blog-hero-grid__image relative z-20" data-img-reveal>
          <figure className={isLeadArticle ? "article-half-card relative overflow-hidden rounded-[16px] border border-deep/10 shadow-[0_24px_80px_rgba(14,40,45,.14)]" : "relative overflow-hidden rounded-[16px] border border-white/10 bg-deep"}>
            <img src={post.heroImage ?? post.featuredImage} alt={isLeadArticle ? "Lead Generation Stack — a multi-channel growth framework" : ""} className="block h-auto w-full" loading="eager" />
          </figure>
        </div>
      </div>

      <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,760px)] lg:justify-start lg:gap-16">
          <aside>
            <TableOfContents items={tocItems} activeId={activeId} />
          </aside>

          {isLeadArticle ? (
            <article className="min-w-0">
              <p className="text-[clamp(1.25rem,2vw,1.55rem)] leading-[1.65] text-deep/75" data-fade>
                Generating leads is not about collecting thousands of email addresses or sending endless sales messages. It is about reaching the right people, understanding their challenges, and offering a solution when they need it.
              </p>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Many businesses struggle with low-quality leads, inconsistent follow-ups, and rising customer acquisition costs. In 2027, a sustainable sales pipeline will depend on combining effective targeting, personalized communication, AI-powered tools, and measurable processes.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                At ZERVV, we believe effective lead generation starts with understanding customers rather than simply selling to them. Here are 10 practical strategies to help your business attract qualified leads and convert them into customers.
              </p>

              <h2 id="define-your-ideal-customer-profile" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                1. Define your ideal customer profile (ICP)
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Start by identifying who is most likely to benefit from your product or service. Consider their industry, location, company size, decision-makers, budget, and business challenges. For example, a business automation agency could target growing companies struggling with manual processes and disconnected software.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Use tools such as LinkedIn Sales Navigator and Apollo.io to build a relevant prospect list. Prioritize customer fit over the number of contacts.
              </p>

              <h2 id="use-ai-powered-lead-generation" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                2. Use AI-powered lead generation
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                AI can help research prospects, identify buying signals, prioritize high-potential leads, and personalize outreach. It can also reduce repetitive work for sales teams. However, automated messages should be reviewed by a human to ensure they are accurate, relevant, and genuinely helpful.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Start with one time-consuming task, such as prospect research or lead qualification, and measure whether AI improves its quality and efficiency.
              </p>

              <h2 id="build-relationships-through-linkedin" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                3. Build relationships through LinkedIn
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                LinkedIn is a valuable channel for B2B lead generation and connecting with decision-makers. Optimize your profile, identify relevant prospects, and engage with their content before starting a sales conversation. Send personalized connection requests and ask questions about real business challenges rather than immediately pitching your services.
              </p>

              <h2 id="invest-in-seo-and-ai-search" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                4. Invest in SEO and AI search visibility
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Your website should attract potential customers even when your sales team is offline. Publish helpful content that answers questions such as “How can I generate qualified B2B leads?” and “How can I automate my sales pipeline?” Optimize service pages, publish case studies, improve page speed, and include clear calls to action.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                The same foundational SEO practices also support visibility in AI-powered search experiences such as Google AI Overviews and AI Mode. See{" "}
                <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noreferrer" className="font-semibold text-deep underline decoration-volt decoration-2 underline-offset-4">
                  Google’s official AI search optimization guidance
                </a>.
              </p>

              <figure className="mt-10 overflow-hidden rounded-[12px]" data-img-reveal>
                <img src={post.featuredImage} alt="Proven lead generation strategies for business growth in 2027" className="aspect-[16/9] w-full object-cover" loading="lazy" />
                <figcaption className="mt-3 text-xs leading-relaxed text-ink/45">
                  SEO, AI search visibility, and conversion-focused content should work as one system.
                </figcaption>
              </figure>

              <h2 id="personalize-cold-email-outreach" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                5. Personalize cold email outreach and follow-ups
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Build a verified prospect list and write short, relevant emails. Include a personalized opening, a genuine business observation, a clear value proposition, and an easy question or call to action.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Follow up with a new insight, relevant resource, or case study rather than repeatedly asking for a reply. A sample sequence is an introduction on day 1, an insight on day 4, a useful resource on day 7, and a discovery call invitation on day 14. Respect email marketing requirements and opt-out requests.
              </p>

              <h2 id="automate-lead-management" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                6. Automate lead management with CRM systems
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                A Customer Relationship Management (CRM) system keeps prospect information, conversations, and sales opportunities organized. Tools such as HubSpot and GoHighLevel, combined with Zapier, Make, or n8n, can automate repetitive steps in the sales process.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                A practical workflow: capture enquiries, save them in your CRM, qualify leads, assign an owner, send appropriate follow-ups, and book discovery calls. Track the outcome of every opportunity so no potential customer is forgotten.
              </p>

              <h2 id="use-lead-magnets-and-landing-pages" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                7. Use lead magnets and high-converting landing pages
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Many website visitors are not ready to buy immediately. Offer a relevant lead magnet, such as a free audit, checklist, guide, template, or consultation, to capture their interest.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Create a landing page with a clear benefit-driven headline, a short explanation of your solution, verified social proof, a simple form, and one clear call to action. This is a practical way to improve conversion rate optimization (CRO) without relying on additional website traffic.
              </p>

              <h2 id="combine-inbound-and-outbound" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                8. Combine inbound and outbound lead generation
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Inbound channels, such as SEO, social media, and educational content, attract customers who are looking for solutions. Outbound channels, such as LinkedIn and email outreach, allow businesses to proactively reach relevant prospects.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Combine both approaches and use your CRM to track lead sources. Invest more effort in channels that consistently generate qualified opportunities, not just traffic or enquiries.
              </p>

              <h2 id="generate-referrals-and-trust" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                9. Generate referrals and build trust with social proof
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Satisfied customers and strategic partners can become valuable referral sources. Request honest feedback, publish verified case studies, and build relationships with complementary businesses. Customer success stories should explain the problem, the solution, and the actual outcome.
              </p>

              <h2 id="measure-what-matters" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                10. Measure what matters
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Track cost per lead (CPL), qualified leads, positive reply rate, appointment booking rate, lead-to-customer conversion rate, customer acquisition cost (CAC), and return on investment (ROI). Review these metrics regularly to identify where your sales pipeline needs improvement.
              </p>

              <h2 id="build-a-better-sales-pipeline" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                Build a better sales pipeline with ZERVV
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Effective lead generation is about building meaningful customer relationships, not simply increasing the number of enquiries. At ZERVV, we help businesses connect prospect research, outreach, digital marketing, CRM management, and business automation into a structured growth system.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Ready to turn more prospects into customers? Connect with ZERVV and let’s build a lead generation strategy around your business goals.
              </p>

              <div className="mt-10 border-t border-ink/10 pt-8" data-fade>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/45">Related ZERVV services</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link to="/services/paid-media/lead-generation" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold hover:border-volt hover:bg-volt/10">Lead Generation</Link>
                  <Link to="/paid-media" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold hover:border-volt hover:bg-volt/10">Paid Media</Link>
                  <Link to="/services/automation/marketing-automation" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold hover:border-volt hover:bg-volt/10">Marketing Automation</Link>
                </div>
              </div>
            </article>
          ) : (
            <article className="min-w-0">
              <p className="text-[clamp(1.25rem,2vw,1.55rem)] leading-[1.65] text-deep/75" data-fade>
                Strong {post.category.toLowerCase()} results come from a clear strategy, consistent execution, and a willingness to measure what is working.
              </p>

              <h2 id="build-around-a-clear-objective" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                Build around a clear objective
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Start with the outcome you need to achieve, whether that is generating qualified leads, increasing sales, improving engagement, or building long-term brand authority. Choose focused metrics that connect every campaign decision to <strong className="font-semibold text-ink">business growth</strong>.
              </p>

              <h2 id="create-a-repeatable-system" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                Create a repeatable system
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Define the audience, message, channel, and follow-up process before you launch. Test your ideas in small stages, use the insights you gather to improve performance, and document the process so successful work can scale across your organization.
              </p>

              <figure className="mt-10 overflow-hidden rounded-[12px]" data-img-reveal>
                <img src={post.featuredImage} alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" />
              </figure>

              <h2 id="measure-refine-and-improve" className="mt-14 scroll-mt-28 text-[clamp(2rem,4vw,3.15rem)] leading-[1.05] tracking-[-0.04em]" data-fade>
                Measure, refine, and improve
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-ink/68 sm:text-lg" data-fade>
                Review conversion data and customer feedback regularly. Double down on the channels and messages that create meaningful results, then remove or redesign the parts that add activity without creating value.
              </p>
            </article>
          )}
        </div>
      </main>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-[760px] rounded-[20px] border border-white/10 bg-[#0E282D] p-5 shadow-[0_18px_50px_-32px_rgba(9,34,40,0.45)] sm:p-7">
            <p className="text-lg font-semibold text-white">About the author</p>
            <div className="mt-6 flex items-center gap-4">
              <img src={PHOTO_AWAIS} alt="Awais Nadeem, ZERVV CEO" className="h-14 w-14 shrink-0 rounded-full object-cover object-top" />
              <div>
                <p className="text-xl font-semibold text-white">Awais Nadeem</p>
                <p className="mt-1 text-sm text-aqua/70">CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[20px] bg-ink px-5 py-14 text-center text-white sm:px-10 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_110%,rgba(31,230,7,0.18),transparent_55%)]" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-volt">Build your next growth engine</p>
            <h2 className="mt-5 text-[clamp(2.35rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.045em]">
              Ready to Turn More Opportunities Into Customers?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.7] text-aqua/75 sm:text-lg">
              Let's build a smarter lead generation strategy that attracts the right audience and turns interest into measurable business growth.
            </p>
            <div className="mt-8 flex justify-center">
              <Button to="/contact" variant="light">Get in Touch</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
