import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/pages/CompanyPlaceholder";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui";
import { TEAM } from "@/data/site";
import NotFound from "@/pages/NotFound";

export default function BlogArticle({ slug }: { slug: string }) {
  const postIndex = BLOG_POSTS.findIndex((post) => post.slug === slug);
  const post = BLOG_POSTS[postIndex];

  if (!post) return <NotFound />;

  useSeo(`${post.title} — ZERVV Blog`, post.description);

  const previous = BLOG_POSTS[(postIndex - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const next = BLOG_POSTS[(postIndex + 1) % BLOG_POSTS.length];

  return (
    <div className="bg-white text-ink">
      <section className="grain relative isolate overflow-hidden border-b border-white/5 bg-deep pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-28 -top-32 h-[620px] w-[620px] rounded-full bg-volt/[0.12] blur-[160px]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-[42%] h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/[0.14] blur-[120px]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-volt/[0.10] to-transparent" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink inline-flex items-center gap-2 hover:text-white">
              <span className="h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link to="/blog" className="ulink hover:text-white">Blog</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{post.title}</span>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white/85">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <CalendarDays size={13} /> {post.date}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <Clock size={13} /> Max 4 min read
            </span>
          </div>

          <h1 className="mt-8 max-w-[1120px] text-[clamp(3rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.055em] text-white">
            {post.title}
          </h1>

          <div className="mt-10 border-t border-white/20 pt-8">
            <p className="max-w-3xl text-lg leading-relaxed text-aqua/80 sm:text-xl">
              {post.description}
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 sm:py-20">
        <article className="mx-auto max-w-[760px]">
          <p className="text-xl leading-[1.75] text-deep/75">
            Strong {post.category.toLowerCase()} results come from a clear strategy, consistent execution, and a willingness to measure what is working. ZERVV helps businesses turn that process into a practical growth system.
          </p>

          <h2 className="mt-12 text-3xl leading-tight">Build around a clear objective</h2>
          <p className="mt-5 leading-[1.8] text-deep/70">
            Start with the outcome you need to achieve, whether that is generating qualified leads, increasing sales, improving engagement, or building long-term brand authority. Choose focused metrics that connect every campaign decision to business growth.
          </p>

          <h2 className="mt-10 text-3xl leading-tight">Create a repeatable system</h2>
          <p className="mt-5 leading-[1.8] text-deep/70">
            Define the audience, message, channel, and follow-up process before you launch. Test your ideas in small stages, use the insights you gather to improve performance, and document the process so successful work can scale across your organization.
          </p>

          <h2 className="mt-10 text-3xl leading-tight">Measure, refine, and improve</h2>
          <p className="mt-5 leading-[1.8] text-deep/70">
            Review conversion data and customer feedback regularly. Double down on the channels and messages that create meaningful results, then remove or redesign the parts that add activity without creating value.
          </p>

          <div className="mt-12 flex items-center gap-4 rounded-[22px] bg-mint p-5 sm:p-7">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-volt text-lg font-bold">Z</div>
            <div>
              <p className="font-semibold">ZERVV Team</p>
              <p className="mt-1 text-sm text-deep/60">Marketing insight</p>
            </div>
          </div>
        </article>
      </main>

      <section className="border-y border-ink/10 bg-mint/40">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 px-5 sm:px-8 md:grid-cols-2">
          <Link to={`/blog/${previous.slug}`} className="group border-b border-ink/10 py-10 md:border-b-0 md:border-r md:px-8 md:py-14 md:pl-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-deep/50">Previous article</span>
            <span className="mt-3 flex items-center gap-3 text-lg font-semibold group-hover:text-deep/70"><ArrowLeft size={18} /> {previous.title}</span>
          </Link>
          <Link to={`/blog/${next.slug}`} className="group py-10 text-left md:px-8 md:py-14 md:pr-0 md:text-right">
            <span className="text-xs font-semibold uppercase tracking-wider text-deep/50">Next article</span>
            <span className="mt-3 flex items-center justify-start gap-3 text-lg font-semibold group-hover:text-deep/70 md:justify-end">{next.title} <ArrowRight size={18} /></span>
          </Link>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[28px] bg-ink px-5 py-16 text-center text-white sm:px-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(223,242,245,0.12),transparent_58%)]" aria-hidden="true" />
          <div className="relative z-10">
            <div className="mb-6 flex justify-center -space-x-2" aria-hidden="true">
              {TEAM.slice(0, 3).map((member) => (
                <img key={member.name} src={member.photo} alt="" className="h-12 w-12 rounded-full border-2 border-ink object-cover object-top" loading="lazy" />
              ))}
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-tight">Get your free initial consultation</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/contact" variant="light">Free Strategy Call</Button>
              <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
