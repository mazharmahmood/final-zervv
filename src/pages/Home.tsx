import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Quote } from "lucide-react";
import { Link } from "@/lib/router";
import { useSeo } from "@/lib/seo";
import { gsap } from "@/lib/anim";
import { CATEGORIES, INDUSTRIES, PROCESS, PROMISES, REASONS, STATS, servicesIn } from "@/data/site";
import { IMG } from "@/data/site";
import { LOGO } from "@/components/Logo";
import { Button, Eyebrow, RollingNumber, SectionHeading, SplitText } from "@/components/ui";
import { CTASection } from "@/components/Sections";
import { IndustryCard } from "@/components/Cards";
import { Orbit } from "@/components/Orbit";
import { TeamSection } from "@/components/Team";
import { ProcessAnimation } from "@/components/ProcessAnimation";
import { CATEGORY_ICONS } from "@/components/icons";
import { cn } from "@/utils/cn";

export default function Home() {
  useSeo(
    "ZERVV — Building Smarter Strategies. Accelerating Business Growth.",
    "Creative thinking, digital expertise, and intelligent solutions to move your business forward. Performance marketing, web development, automation and business support.",
  );
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Industries />
      <WhyZervv />
      <Process />
      <TeamSection />
      <PromiseSection />
      <CTASection />
    </>
  );
}

/* ============================ HERO ============================ */
function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]")).map((l) => ({
      d: parseFloat(l.dataset.depth || "0"),
      x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3" }),
      y: gsap.quickTo(l, "y", { duration: 1.2, ease: "power3" }),
    }));
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => {
        l.x(nx * l.d);
        l.y(ny * l.d);
      });
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);


  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-deep text-white">
      <div className="grid-lines absolute inset-0" />
      <div className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-volt/[0.07] blur-[140px]" />
      <div className="absolute right-[-10%] top-[10%] h-[640px] w-[640px] rounded-full bg-volt/[0.12] blur-[160px]" />

      {/* Orbit visual: Z emblem with rotating services */}
      <div className="pointer-events-none absolute right-[-38%] top-[12%] w-[520px] opacity-35 sm:right-[-18%] sm:opacity-50 lg:right-[3%] lg:top-1/2 lg:w-[470px] lg:-translate-y-1/2 lg:opacity-100 xl:right-[5%] xl:w-[580px]">
        <div data-hero-fade data-delay="0.6">
          <Orbit />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-12 pt-32 sm:px-8 lg:px-10 lg:pt-36">
        <div data-hero-fade data-delay="0.1">
          <Eyebrow light>Digital Growth Agency</Eyebrow>
        </div>
        <h1 className="mt-7 text-[clamp(2.3rem,5.2vw,5.4rem)] leading-[1.05]" data-hero data-delay="0.2">
          <SplitText text={"Building Smarter\nStrategies.\nAccelerating\nBusiness *Growth.*"} />
        </h1>
        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg">
            <p className="text-lg text-aqua/80 sm:text-xl" data-hero-fade data-delay="0.9">
              Creative thinking, digital expertise, and intelligent solutions to move your business forward.
            </p>
            <div className="mt-9 flex flex-wrap gap-3" data-hero-fade data-delay="1.05">
              <Button to="/services" variant="volt">Explore Our Services</Button>
              <Button to="/contact" variant="ghost">Let's Talk</Button>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

/* ============================ ABOUT ============================ */
function About() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[32px] lg:col-span-7" data-img-reveal="up">
            <img src={IMG.team} alt="ZERVV team collaborating" loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale-[60%]" />
            <div className="absolute inset-0 bg-deep/30 mix-blend-multiply" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/90 p-4 backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-auto sm:gap-10">
              <div>
                <p className="eyebrow text-[0.56rem] text-deep/50">Our approach</p>
                <p className="mt-1 font-display text-lg text-ink">Fully managed. Zero hassle.</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-volt text-ink"><Check size={18} /></span>
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1">
              {STATS.map((s, i) => (
                <div key={s.label} className={cn("flex flex-col justify-between rounded-[28px] p-7", ["bg-mint", "bg-aqua", "bg-lavender"][i])} data-fade data-delay={i * 0.1}>
                  <p className="eyebrow text-[0.6rem] text-deep/60">{s.label}</p>
                  <p className="mt-6 font-display text-5xl text-ink sm:text-6xl lg:text-5xl xl:text-6xl">
                    <RollingNumber value={s.value} suffix={s.suffix} />
                  </p>
                </div>
              ))}
            </div>
            <Button to="/about" variant="outline-dark" className="self-start">More about ZERVV</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ EXPERTISE ============================ */
function Expertise() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative overflow-hidden bg-deep py-24 text-white sm:py-32" id="expertise">
      <div className="grid-lines absolute inset-0" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading light eyebrow="Our Expertise" title="Expertise that *compounds* your growth." />
          <div data-fade>
            <Button to="/services" variant="ghost">All Services</Button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 lg:h-[600px] lg:flex-row" data-stagger>
          {CATEGORIES.map((c, i) => {
            const on = active === i;
            const Icon = CATEGORY_ICONS[c.key];
            return (
              <div
                key={c.key}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative overflow-hidden rounded-[30px] border border-white/10 transition-[flex-grow,background-color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:min-w-0",
                  on ? "bg-mint text-ink lg:flex-[3.4]" : "bg-ink/60 lg:flex-1",
                )}
              >
                <div className={cn("brand-img absolute inset-0 transition-opacity duration-700", on ? "opacity-0" : "opacity-30")}>
                  <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                {/* Collapsed (desktop) */}
                <div className={cn("absolute inset-0 hidden flex-col justify-between p-7 transition-opacity duration-500 lg:flex", on ? "pointer-events-none opacity-0" : "opacity-100")}>
                  <span />
                  <p className="origin-bottom-left translate-x-8 -rotate-90 whitespace-nowrap font-display text-3xl text-white" style={{ width: 0 }}>
                    {c.name}
                  </p>
                </div>
                {/* Expanded */}
                <div className={cn("relative flex h-full flex-col p-7 transition-opacity duration-700 sm:p-10", on ? "opacity-100 delay-200" : "lg:opacity-0")}>
                  <div className="flex items-start justify-between">
                    <span className={cn("grid h-14 w-14 place-items-center rounded-2xl", on ? "bg-deep text-volt" : "bg-volt text-ink")}>
                      <Icon size={24} />
                    </span>

                  </div>
                  <h3 className={cn("mt-8 text-3xl sm:text-4xl lg:text-5xl", on ? "text-ink" : "text-white")}>{c.name}</h3>
                  <p className={cn("mt-4 max-w-md", on ? "text-deep/75" : "text-aqua/70")}>{c.description}</p>
                  <ul className="mt-auto grid gap-2 pt-8 sm:grid-cols-2">
                    {servicesIn(c.key).map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          className={cn(
                            "group/s flex items-center justify-between rounded-2xl px-4 py-3.5 font-medium transition-colors duration-300",
                            on ? "bg-white text-ink hover:bg-deep hover:text-white" : "bg-white/5 text-white hover:bg-volt hover:text-ink",
                          )}
                        >
                          {s.name}
                          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/s:rotate-45" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================ INDUSTRIES (horizontal) ============================ */
function Industries() {
  return (
    <section className="relative overflow-hidden bg-aqua lg:h-screen" data-hscroll id="industries">
      <div className="flex h-full items-center py-24 lg:py-0">
        <div className="no-scrollbar flex w-full snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:px-8 lg:w-max lg:overflow-visible lg:px-10" data-hscroll-track>
          <div className="flex w-[85vw] shrink-0 snap-start flex-col justify-center pr-6 sm:w-[60vw] lg:w-[34vw] lg:pr-16">
            <Eyebrow>Industries We Serve</Eyebrow>
            <h2 className="mt-5 text-[2rem] leading-[1.1] text-ink sm:text-[2.6rem] lg:text-[3.25rem]" data-split>
              <SplitText text="Deep focus on the sectors we *know.*" accentClass="accent-mark" />
            </h2>
            <p className="mt-6 max-w-sm text-lg text-deep/70" data-fade>
              Tailored strategies for businesses of all sizes — built around the realities of your market.
            </p>
            <div className="mt-8" data-fade>
              <Button to="/industries" variant="dark">All Industries</Button>
            </div>
          </div>
          {INDUSTRIES.map((ind, i) => (
            <IndustryCard key={ind.slug} i={ind} index={i} className="h-[460px] w-[78vw] shrink-0 snap-start sm:w-[380px] lg:h-[68vh] lg:w-[400px]" />
          ))}
          <Link to="/industries" className="group flex h-[460px] w-[78vw] shrink-0 snap-start flex-col justify-between rounded-[28px] bg-deep p-8 text-white sm:w-[340px] lg:h-[68vh]">
            <img src={LOGO.emblem} alt="" className="h-14 w-auto self-start" style={{ aspectRatio: "373 / 330" }} />
            <div>
              <p className="font-display text-4xl leading-tight">Don't see your industry?</p>
              <p className="mt-3 text-aqua/70">Our playbooks adapt to any business that wants to grow.</p>
              <span className="mt-8 inline-flex items-center gap-2 text-volt">
                Let's talk <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          <div className="w-1 shrink-0 lg:w-[6vw]" />
        </div>
      </div>
    </section>
  );
}

/* ============================ WHY ZERVV ============================ */
export function WhyZervv() {
  return (
    <section className="relative bg-mint py-24 sm:py-32" id="why">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:px-10">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Why Choose ZERVV" title="A growth partner, not *just* a vendor." sub="We remove the friction of hiring, training and managing — so you can focus on running your business." />
          <div className="mt-10 flex items-center gap-5" data-fade>
            <img src={LOGO.badge} alt="" className="h-16 w-16" />
            <p className="max-w-[16rem] text-sm text-deep/70">Every engagement starts with a free strategy call — no strings attached.</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2" data-stagger>
          {REASONS.map((r, i) => (
            <div key={r.title} className="group relative isolate overflow-hidden rounded-[28px] bg-white p-8 ring-1 ring-ink/5">
              <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-deep transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
              <span className="font-label text-xs text-deep/40 transition-colors group-hover:text-volt">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-10 text-2xl text-ink transition-colors duration-500 group-hover:text-white">{r.title}</h3>
              <p className="mt-3 text-deep/70 transition-colors duration-500 group-hover:text-aqua/75">{r.text}</p>
              <span className="mt-6 block h-[3px] w-10 rounded-full bg-volt transition-all duration-700 group-hover:w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ PROCESS ============================ */
export function Process() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32" id="process">
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeading light eyebrow="Our Process" title="Simple, stress-free, *built* for momentum." />
          <ProcessAnimation />
        </div>
        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/10 lg:block" />
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-volt/30 lg:block" data-line />
          {/* Travelling dot — runs start → end, then restarts */}
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden lg:block" aria-hidden="true">
            <span className="process-dot absolute top-0 block">
              <span className="absolute right-0 top-1/2 h-px w-28 -translate-y-1/2 bg-gradient-to-r from-transparent to-volt" />
              <span className="absolute left-0 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt shadow-[0_0_12px_3px_rgba(31,230,7,0.75),0_0_28px_8px_rgba(31,230,7,0.35)]" />
            </span>
          </div>
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8" data-stagger data-stagger-delay="0.15">
            {PROCESS.map((p) => (
              <div key={p.n} className="group relative pl-20 lg:pl-0">
                <span className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full border border-volt/40 bg-ink font-label text-sm text-volt transition-all duration-500 group-hover:bg-volt group-hover:text-ink lg:relative">
                  {p.n}
                </span>
                <h3 className="text-2xl lg:mt-10 lg:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-xs text-aqua/65">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ PROMISE (testimonials) ============================ */
function PromiseSection() {
  const [i, setI] = useState(0);
  const n = PROMISES.length;
  useEffect(() => {
    const t = window.setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => window.clearInterval(t);
  }, [n, i]);
  const p = PROMISES[i];
  return (
    <section className="relative overflow-hidden bg-lavender py-24 sm:py-32" id="testimonials">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionHeading eyebrow="Client Promise" title="What every client *can count on.*" />
            <div className="mt-10 flex gap-3" data-fade>
              <button type="button" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)} className="grid h-14 w-14 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-volt">
                <ArrowLeft size={20} />
              </button>
              <button type="button" aria-label="Next" onClick={() => setI((i + 1) % n)} className="grid h-14 w-14 place-items-center rounded-full bg-ink text-volt transition-colors hover:bg-volt hover:text-ink">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="relative rounded-[32px] bg-white p-8 sm:p-14" data-fade>
            <Quote className="h-12 w-12 fill-volt text-volt" />
            <blockquote key={i} className="mt-8 min-h-[9em] font-display text-2xl leading-snug text-ink animate-[fadeSlide_0.8s_cubic-bezier(0.16,1,0.3,1)_both] sm:min-h-[7em] sm:text-4xl">
              “{p.quote}”
            </blockquote>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-8">
              <div className="flex items-center gap-4">
                <img src={LOGO.badge} alt="" className="h-12 w-12" />
                <div>
                  <p className="font-medium text-ink">The ZERVV Commitment</p>
                  <p className="text-sm text-deep/60">{p.label}</p>
                </div>
              </div>
              <div className="flex gap-2" role="tablist" aria-label="Promises">
                {PROMISES.map((_, k) => (
                  <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Promise ${k + 1}`} onClick={() => setI(k)} className="relative h-1.5 w-10 overflow-hidden rounded-full bg-ink/10">
                    {k === i && <span className="absolute inset-y-0 left-0 w-full origin-left animate-[progress_7s_linear_both] bg-deep" />}
                    {k < i && <span className="absolute inset-0 bg-deep/40" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}