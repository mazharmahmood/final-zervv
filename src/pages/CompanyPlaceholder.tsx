import { ArrowRight, ArrowUpRight, ClipboardList, Headphones } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";

export function BlogPage() {
  useSeo("ZERVV Blog", "Insights on digital marketing, web design, AI and business growth from ZERVV.");
  return (
    <section className="grain flex min-h-[100svh] items-center overflow-hidden bg-deep text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-32 sm:px-8 lg:px-10">
        <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.98]">The ZERVV Blog</h1>
        <p className="mt-6 max-w-xl text-lg text-aqua/75">Our latest marketing, AI and growth insights are coming soon.</p>
        <Button to="/contact" variant="volt" className="mt-8">Talk to ZERVV <ArrowUpRight size={16} /></Button>
      </div>
    </section>
  );
}

export function CareersPage() {
  useSeo("Careers at ZERVV", "Explore opportunities to build smarter strategies and meaningful careers with ZERVV.");
  return (
    <>
      <section className="grain relative overflow-hidden bg-deep pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-volt/10 blur-[140px]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] items-end gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-10">
          <div>
            <Eyebrow light>Join ZERVV</Eyebrow>
            <h1 className="mt-6 max-w-4xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.98]">
              Let&apos;s build your career with <span className="text-volt">purpose.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-aqua/75">
              Join a team that values clear thinking, reliable delivery and meaningful growth for every client and colleague.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="#open-roles" variant="volt">View open roles <ArrowRight size={16} /></Button>
              <Button to="/contact" variant="ghost">Get in touch</Button>
            </div>
          </div>
          <div className="hidden min-h-[380px] place-items-center lg:grid" aria-hidden="true">
            <div className="relative h-72 w-72">
              <span className="absolute inset-0 rounded-full border border-volt/25" />
              <span className="absolute inset-[18%] rounded-full border border-aqua/20" />
              <span className="absolute inset-[34%] grid place-items-center rounded-full bg-volt text-2xl font-bold text-ink">ZERVV</span>
            </div>
          </div>
        </div>
      </section>

      <section id="open-roles" className="scroll-mt-24 bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Eyebrow>Open roles</Eyebrow>
            <h2 className="mt-4 text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.08] tracking-[-0.035em]">
              Find your place on <span className="accent-mark">the team.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Link
              to="/services/customer-support"
              className="group flex min-h-[230px] flex-col rounded-[24px] border border-ink/10 bg-lavender p-7 transition-all duration-500 hover:-translate-y-1 hover:border-volt hover:bg-volt sm:p-8"
            >
              <span className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-volt text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-volt">
                  <Headphones size={26} />
                </span>
                <span className="font-label text-xs text-deep/50">03</span>
              </span>
              <h3 className="mt-auto pt-8 text-[clamp(1.5rem,2vw,2rem)] font-semibold leading-tight">Customer Support</h3>
              <p className="mt-3 text-base text-deep/70">Friendly, fast support your customers remember.</p>
            </Link>

            <Link
              to="/services/administrative-support"
              className="group flex min-h-[230px] flex-col rounded-[24px] border border-ink/10 bg-lavender p-7 transition-all duration-500 hover:-translate-y-1 hover:border-volt hover:bg-volt sm:p-8"
            >
              <span className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-mint text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-volt">
                  <ClipboardList size={26} />
                </span>
                <span className="font-label text-xs text-deep/50">04</span>
              </span>
              <h3 className="mt-auto pt-8 text-[clamp(1.5rem,2vw,2rem)] font-semibold leading-tight">Administrative Support</h3>
              <p className="mt-3 text-base text-deep/70">Organized, accurate, always on time.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="grain relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-volt/10 blur-[140px]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:px-10">
          <div>
            <h2 className="max-w-2xl text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              Let&apos;s grow at ZERVV <span className="block text-volt">together.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-aqua/75 sm:text-lg">
              Explore an opportunity with ZERVV and tell us where your skills can make the biggest impact.
            </p>
            <div className="mt-7 divide-y divide-white/15 border-y border-white/15">
              {[
                ["01", "A role matched to your strengths", "Find work that uses what you do best."],
                ["02", "Clear goals and real ownership", "Know what success looks like and grow through it."],
                ["03", "A team built around service", "Work with people committed to quality and progress."],
              ].map(([number, title, text]) => (
                <article key={number} className="flex gap-4 py-4">
                  <span className="mt-1 font-label text-xs text-volt">{number}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-aqua/65">{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="volt">Apply now</Button>
              <Button to="/contact" variant="ghost">Get in touch</Button>
            </div>
          </div>

          <div className="roadmap-block-field relative min-h-[400px] overflow-hidden sm:min-h-[480px]" aria-hidden="true">
            <span className="roadmap-floating-block roadmap-block--volt" data-depth="16" />
            <span className="roadmap-floating-block roadmap-block--aqua" data-depth="22" />
            <span className="roadmap-floating-block roadmap-block--deep" data-depth="28" />
            <span className="roadmap-floating-block roadmap-block--mint" data-depth="34" />
            <span className="roadmap-floating-block roadmap-block--volt-muted" data-depth="40" />
          </div>
        </div>
      </section>

      <section className="bg-mint py-16 text-ink sm:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <Eyebrow>Interested in ZERVV?</Eyebrow>
            <p className="mt-3 max-w-2xl text-lg text-deep/75">Send us a message and our team will connect you with the right opportunity.</p>
          </div>
          <Button to="/contact" variant="dark">Contact ZERVV <ArrowUpRight size={16} /></Button>
        </div>
      </section>
    </>
  );
}
