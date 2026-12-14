import { Fragment, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";
import { LOGO } from "./Logo";

/* ---------------- SplitText ----------------
   Renders words wrapped in masks for GSAP reveals.
   Use "\n" for line breaks and *word* for electric-green accent. */
type SplitProps = {
  text: string;
  mode?: "mask" | "plain";
  className?: string;
  accentClass?: string;
};

export function SplitText({ text, mode = "mask", className, accentClass = "text-volt" }: SplitProps) {
  const lines = text.split("\n");
  let inAccent = false;

  const word = (w: string, key: number) =>
    mode === "mask" ? (
      <span key={key} className="sw" aria-hidden="true">
        <span className="sw-i">{w}</span>
      </span>
    ) : (
      <span key={key} className="sw-plain" aria-hidden="true">
        {w}
      </span>
    );

  return (
    <span className={className} aria-label={text.replace(/\*/g, "").replace(/\n/g, " ")}>
      {lines.map((line, li) => {
        // Tokenise words, tracking *accent* spans that may cover several words
        const tokens = line
          .split(" ")
          .filter(Boolean)
          .map((w) => {
            if (w.startsWith("*")) inAccent = true;
            const accent = inAccent;
            if (w.endsWith("*")) inAccent = false;
            return { w: w.replace(/\*/g, ""), accent };
          });

        // Group consecutive accent words so the highlight is one continuous block
        const groups: { accent: boolean; words: string[] }[] = [];
        tokens.forEach((t) => {
          const last = groups[groups.length - 1];
          if (last && last.accent && t.accent) last.words.push(t.w);
          else groups.push({ accent: t.accent, words: [t.w] });
        });

        return (
          <Fragment key={li}>
            {groups.map((g, gi) =>
              g.accent ? (
                <Fragment key={gi}>
                  <span className={accentClass}>
                    {g.words.map((w, wi) => (
                      <Fragment key={wi}>
                        {word(w, wi)}
                        {wi < g.words.length - 1 && " "}
                      </Fragment>
                    ))}
                  </span>{" "}
                </Fragment>
              ) : (
                <Fragment key={gi}>
                  {g.words.map((w, wi) => (
                    <Fragment key={wi}>
                      {word(w, wi)}{" "}
                    </Fragment>
                  ))}
                </Fragment>
              ),
            )}
            {li < lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </span>
  );
}

/** Highlight style for accent words on light backgrounds (dark-teal block, green text). */
export const ACCENT_MARK = "accent-mark";

/* ---------------- Button ---------------- */
type BtnProps = {
  to?: string;
  href?: string;
  children: string;
  variant?: "volt" | "ghost" | "dark" | "outline-dark" | "light";
  className?: string;
  icon?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function Button({ to, href, children, variant = "volt", className, icon = true, type = "button", onClick, disabled }: BtnProps) {
  const inner = (
    <>
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon && (
        <span className="btn-icon">
          <ArrowUpRight size={16} strokeWidth={2.2} />
        </span>
      )}
    </>
  );
  const cls = cn("btn", `btn-${variant}`, icon && "pr-2", className);
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} className={cls}>{inner}</a>;
  return (
    <button type={type} className={cn(cls, disabled && "opacity-60 pointer-events-none")} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}

/* ---------------- Eyebrow ---------------- */
export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={cn("eyebrow inline-flex items-center gap-3", light ? "text-aqua/70" : "text-deep/70", className)} data-fade data-y="20">
      <span className="relative inline-block h-2 w-2 rounded-full bg-volt" />
      {children}
    </div>
  );
}

/* ---------------- Rolling number (Flowrix-style) ---------------- */
export function RollingNumber({ value, suffix, className }: { value: number; suffix?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline leading-none", className)} aria-label={`${value}${suffix ?? ""}`}>
      <span data-count={value} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
      {suffix && <span className="text-volt" aria-hidden="true">{suffix}</span>}
    </span>
  );
}

/* ---------------- Marquee ---------------- */
export function Marquee({ items, className, speed = 40, reverse = false, itemClass, showEmblem = true }: { items: string[]; className?: string; speed?: number; reverse?: boolean; itemClass?: string; showEmblem?: boolean }) {
  const row = (aria: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={aria}>
      {items.map((it, i) => (
        <span key={i} className={cn("flex items-center gap-8 pr-8", itemClass)}>
          <span>{it}</span>
          {showEmblem && <img src={LOGO.emblem} alt="" className="h-[0.55em] w-auto opacity-90" />}
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("marquee overflow-hidden", className)}>
      <div className={cn("marquee-track", reverse && "marquee-reverse")} style={{ ["--marquee-speed" as string]: `${speed}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ---------------- Brand Image ---------------- */
export function BrandImage({ src, alt, className, imgClass, reveal, zoom, eager }: { src: string; alt: string; className?: string; imgClass?: string; reveal?: "up" | "left" | "right"; zoom?: boolean; eager?: boolean }) {
  return (
    <div className={cn("brand-img", className)} data-img-reveal={reveal}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} className={cn("h-full w-full object-cover", imgClass)} data-zoom={zoom ? "" : undefined} />
    </div>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({ eyebrow, title, light, className, eyebrowClassName, sub }: { eyebrow?: string; title: string; light?: boolean; className?: string; eyebrowClassName?: string; sub?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <Eyebrow light={light} className={eyebrowClassName}>{eyebrow}</Eyebrow>}
      <h2 className={cn(eyebrow && "mt-5", "text-[2rem] leading-[1.1] sm:text-[2.6rem] lg:text-[3.25rem]", light ? "text-white" : "text-ink")} data-split>
        <SplitText text={title} accentClass={light ? "text-volt" : ACCENT_MARK} />
      </h2>
      {sub && (
        <p className={cn("mt-6 max-w-xl text-lg", light ? "text-aqua/70" : "text-deep/70")} data-fade>
          {sub}
        </p>
      )}
    </div>
  );
}

/* ---------------- Animated separator ---------------- */
export function Divider({ light }: { light?: boolean }) {
  return <div className={cn("h-px w-full", light ? "bg-white/15" : "bg-ink/15")} data-line />;
}