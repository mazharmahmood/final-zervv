import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { gsap, prefersReducedMotion } from "@/lib/anim";
import { Link } from "@/lib/router";

type Props = {
  category: string;
  title: string;
  accent: string;
  text: string;
  image?: string;
  imageAlt?: string;
  visual?: ReactNode;
  platforms: string[];
  showMeta?: boolean;
  compactDescription?: boolean;
  variant?: "default" | "paid-media";
};

export function ServiceHero({ category, title, accent, text, image, imageAlt, visual, platforms, showMeta = true, compactDescription = false, variant = "default" }: Props) {
  const isPaidMedia = variant === "paid-media";
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;

    const blocks = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-depth]")).map((block) => ({
      depth: Number(block.dataset.heroDepth) || 0,
      x: gsap.quickTo(block, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(block, "y", { duration: 0.9, ease: "power3.out" }),
    }));

    const move = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      blocks.forEach((block) => {
        block.x(x * block.depth);
        block.y(y * block.depth);
      });
    };
    const reset = () => blocks.forEach((block) => {
      block.x(0);
      block.y(0);
    });

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <section ref={heroRef} className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      {!compactDescription && (
        <div className="pointer-events-none absolute -right-36 -top-32 h-[620px] w-[620px] rounded-full bg-volt/[0.09] blur-[160px]" />
      )}

      <div className={`relative mx-auto grid max-w-[1440px] items-center px-5 pt-28 sm:px-8 lg:gap-8 lg:px-10 lg:pt-32 ${compactDescription ? "min-h-[620px]" : "min-h-[min(780px,calc(100svh-76px))]"} ${isPaidMedia ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:grid-cols-[1.05fr_0.95fr]"}`}>
        <div className="relative z-10 py-8 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-aqua/65" data-hero-fade data-delay="0.1">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/services" className="ulink hover:text-white">Services</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{category}</span>
          </nav>

          {!isPaidMedia && showMeta && (
            <div data-hero-fade data-delay="0.2">
              <Eyebrow light>{category} · ZERVV Services</Eyebrow>
            </div>
          )}
          <h1 className={`mt-6 max-w-3xl leading-[0.98] tracking-[-0.035em] ${isPaidMedia ? "text-[clamp(2.8rem,5vw,5rem)] font-normal" : "text-[clamp(2.8rem,5.8vw,5.8rem)]"}`} data-hero data-delay="0.3">
            {title}
            <span className="mt-1 block text-volt">{accent}</span>
          </h1>
          <p className={`${compactDescription ? "mt-4" : "mt-6"} max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl`} data-hero-fade data-delay="0.45">
            {text}
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-hero-fade data-delay="0.55">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/contact" variant="ghost">Get in Touch</Button>
          </div>

          {!isPaidMedia && showMeta && (
            <div className="mt-9 flex max-w-xl flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5" aria-label={`${category} platforms`}>
              {platforms.map((platform) => (
                <span key={platform} className="font-display text-sm font-semibold tracking-wide text-white/75 sm:text-base">
                  {platform}
                </span>
              ))}
            </div>
          )}
        </div>

        {visual ? (
          <div className={`relative mx-auto flex w-full max-w-[680px] items-center self-center py-8 ${isPaidMedia ? "min-h-[560px] sm:min-h-[640px] lg:min-h-[740px]" : "min-h-[390px] sm:min-h-[500px] lg:min-h-[640px]"} lg:max-w-none`} data-img-reveal="up">
            {visual}
          </div>
        ) : image ? (
          <div className={`relative mx-auto min-h-[390px] w-full max-w-[680px] self-end sm:min-h-[500px] lg:min-h-[640px] ${isPaidMedia ? "lg:max-w-none" : ""}`} data-img-reveal="up">
            <div
              className={`absolute right-[8%] top-[7%] h-32 w-32 bg-volt/75 sm:h-48 sm:w-48 ${isPaidMedia ? "z-10" : ""}`}
              data-hero-depth={isPaidMedia ? "48" : "28"}
              data-parallax="12"
              style={{ clipPath: "polygon(15% 0, 100% 0, 100% 75%, 35% 100%)" }}
              aria-hidden="true"
            />
            <div
              className={`absolute bottom-[6%] left-[2%] h-28 w-[78%] rotate-[-8deg] bg-volt/20 sm:h-36 ${isPaidMedia ? "z-10" : ""}`}
              data-hero-depth={isPaidMedia ? "64" : "42"}
              data-parallax="18"
              aria-hidden="true"
            />
            <div className={`absolute bottom-0 top-[8%] ${isPaidMedia ? "inset-x-0" : "inset-x-4 overflow-hidden sm:inset-x-8 lg:inset-x-4"}`}>
              <img
                src={image}
                alt={imageAlt ?? ""}
                fetchPriority="high"
                className={`absolute inset-0 h-full w-full object-cover ${isPaidMedia ? "[mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]" : ""}`}
              />
              {isPaidMedia && (
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/35 via-transparent to-transparent"
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
