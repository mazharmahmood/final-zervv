import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/anim";
import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/router";
import { LOGO } from "./Logo";
import { BrandImage, Eyebrow, SplitText } from "./ui";
import { cn } from "@/utils/cn";

/* ---------------- Inner page hero ---------------- */
type HeroProps = {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs?: { label: string; to?: string }[];
  image?: string;
  visual?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, text, crumbs, image, visual, children }: HeroProps) {
  return (
    <section className="grain relative overflow-hidden bg-deep pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
      <div className="grid-lines absolute inset-0" />
      <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-volt/10 blur-[140px]" />
      <img src={LOGO.emblem} alt="" aria-hidden="true" className="absolute -right-16 bottom-0 hidden h-[420px] w-auto opacity-[0.05] lg:block" data-parallax="12" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/60" data-hero-fade data-delay="0.2">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                {c.to ? <Link to={c.to} className="ulink hover:text-white">{c.label}</Link> : <span className="text-volt">{c.label}</span>}
                {i < crumbs.length - 1 && <span className="text-white/30">/</span>}
              </span>
            ))}
          </nav>
        )}
        <div className={cn("grid items-end gap-12", (image || visual) && "lg:grid-cols-[1.25fr_1fr]")}>
          <div>
            <div data-hero-fade data-delay="0.1">
              <Eyebrow light>{eyebrow}</Eyebrow>
            </div>
            <h1 className="mt-6 text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-6xl xl:text-[4.5rem]" data-hero data-delay="0.2">
              <SplitText text={title} />
            </h1>
            {text && (
              <p className="mt-8 max-w-xl text-lg text-aqua/75 sm:text-xl" data-hero-fade data-delay="0.7">
                {text}
              </p>
            )}
            {children && <div className="mt-10" data-hero-fade data-delay="0.85">{children}</div>}
          </div>
          {visual ? (
            <div className="w-full" data-img-reveal="up">{visual}</div>
          ) : image ? (
            <BrandImage src={image} alt="" eager className="aspect-[4/3] rounded-[28px]" reveal="up" />
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
export function CTASection({
  title = "Ready to grow\nyour business *together?*",
  text = "Book a free strategy call and discover how ZERVV can move your business forward.",
  animate = true,
}: { title?: string; text?: string; animate?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  // 3D tilt toward whichever corner the cursor is over
  useEffect(() => {
    const w = wrap.current, c = card.current, g = glare.current;
    if (!w || !c || !g) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const MAX = 9;
    const rx = gsap.quickTo(c, "rotationX", { duration: 0.25, ease: "power3" });
    const ry = gsap.quickTo(c, "rotationY", { duration: 0.25, ease: "power3" });
    const sc = gsap.quickTo(c, "scale", { duration: 0.25, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * 2 * MAX);
      rx(-(py - 0.5) * 2 * MAX * 0.8);
      sc(1.015);
      g.style.opacity = "1";
      g.style.background = `radial-gradient(520px circle at ${px * 100}% ${py * 100}%, rgba(31,230,7,0.16), rgba(223,242,245,0.06) 35%, transparent 60%)`;
      c.style.setProperty("--edge-x", `${px * 100}%`);
      c.style.setProperty("--edge-y", `${py * 100}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
      sc(1);
      g.style.opacity = "0";
    };
    w.addEventListener("pointermove", move);
    w.addEventListener("pointerleave", leave);
    return () => {
      w.removeEventListener("pointermove", move);
      w.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="relative bg-ink px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div ref={wrap} className="mx-auto max-w-[1440px]" style={{ perspective: "1400px" }}>
      <div
        ref={card}
        className="cta-3d group/cta relative rounded-[28px] border border-white/10 bg-gradient-to-br from-deep via-ink to-ink px-6 py-14 text-white shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] sm:rounded-[32px] sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        {/* cursor-following glare */}
        <div ref={glare} className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] opacity-0 transition-opacity duration-500" aria-hidden="true" />
        {/* glowing edge that follows the cursor */}
        <div className="cta-edge pointer-events-none absolute inset-0 z-[2] rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/cta:opacity-100" aria-hidden="true" />
        {/* clipped background layer (keeps 3D depth for content) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
        {/* soft brand glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-volt/[0.12] blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[300px] w-[300px] rounded-full bg-volt/[0.05] blur-[100px]" />

        {/* single rotating open arc (not a full circle) */}
        <div className="pointer-events-none absolute -bottom-24 -right-20 h-[260px] w-[260px] sm:-right-12 sm:h-[320px] sm:w-[320px]" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="spin-slow h-full w-full" style={{ animationDuration: "22s" }}>
            <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(223,242,245,0.14)" strokeWidth="0.4" strokeDasharray="1.5 3" pathLength="360" />
            <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(31,230,7,0.55)" strokeWidth="0.45" strokeLinecap="round" strokeDasharray="18 342" pathLength="360" />
          </svg>
        </div>
        </div>

        <div className="relative z-[3] grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16" style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5" data-fade={animate || undefined} data-y="20">
              <span className="h-2 w-2 rounded-full bg-volt shadow-[0_0_8px_#1FE607]" />
              <span className="cta-strategy-label eyebrow text-[0.6rem] text-volt">Your strategy call</span>
            </span>
            <h2 className="cta-title mt-6 text-[2.2rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem]" data-split={animate || undefined}>
              <SplitText text={title} accentClass="text-volt" />
            </h2>
            <p className="cta-description mt-6 max-w-xl text-lg text-aqua/70" data-fade={animate || undefined}>{text}</p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end" data-fade={animate || undefined}>
            <Link
              to="/contact"
              data-cursor="Contact"
              className="group relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-[0_0_30px_-8px_rgba(31,230,7,0.45)] transition-shadow duration-500 hover:shadow-[0_0_40px_-6px_rgba(31,230,7,0.6)]"
            >
              {/* bright line rotating around the button border */}
              <span
                aria-hidden="true"
                className="spin-slow pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2"
                style={{
                  animationDuration: "4s",
                  background: "conic-gradient(from 0deg, transparent 0deg, transparent 260deg, rgba(31,230,7,0.25) 300deg, #1FE607 345deg, #EAF8E7 355deg, transparent 360deg)",
                }}
              />
              <span className="pointer-events-none absolute inset-0 rounded-full border border-white/10" aria-hidden="true" />
              <span className="relative inline-flex items-center gap-4 rounded-full bg-ink py-2.5 pl-7 pr-2.5 text-[1.02rem] font-medium text-white">
                <span className="ulink">Get in touch</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-volt text-ink transition-transform duration-500 group-hover:translate-x-0.5">
                  <ArrowRight size={18} strokeWidth={2.2} />
                </span>
              </span>
            </Link>
            <Link
              to="/contact"
              data-cursor="Strategy"
              className="group inline-flex items-center gap-4 rounded-full border border-white/15 bg-white/5 py-2.5 pl-7 pr-2.5 text-[1.02rem] font-medium text-white transition-colors duration-300 hover:border-volt/50 hover:bg-white/10"
            >
              <span className="ulink">Free Strategy Call</span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-volt transition-colors duration-300 group-hover:border-volt/50">
                <ArrowRight size={18} strokeWidth={2.2} />
              </span>
            </Link>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}