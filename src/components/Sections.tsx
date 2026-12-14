import type { ReactNode } from "react";
import { Link } from "@/lib/router";
import { LOGO } from "./Logo";
import { BrandImage, Eyebrow, SplitText } from "./ui";
import { cn } from "@/utils/cn";
import { MarketingPlanCTA } from "./MarketingPlanCTA";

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
                {c.to ? (
                  <Link to={c.to} className={cn("ulink hover:text-white", c.label === "Home" && "inline-flex items-center gap-2")}>
                    {c.label === "Home" && <span className="h-2 w-2 rounded-full bg-volt" aria-hidden="true" />}
                    {c.label}
                  </Link>
                ) : <span className="text-volt">{c.label}</span>}
                {i < crumbs.length - 1 && <span className="text-white/30">/</span>}
              </span>
            ))}
          </nav>
        )}
        <div className={cn("grid items-end gap-12", (image || visual) && "lg:grid-cols-[1.25fr_1fr]")}>
          <div>
            {eyebrow && (
              <div data-hero-fade data-delay="0.1">
                <Eyebrow light>{eyebrow}</Eyebrow>
              </div>
            )}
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
  title,
  text,
}: { title?: string; text?: string; animate?: boolean }) {
  return <MarketingPlanCTA title={title} text={text} />;
}