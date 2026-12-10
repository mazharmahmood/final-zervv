import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@/lib/router";
import { FITFOODIE_APPROACH, FITFOODIE_BOARD, FITFOODIE_DELIVERABLES, FITFOODIE_PACK, FITFOODIE_PALETTE } from "@/data/site";
import { BrandImage, Button, Eyebrow } from "./ui";

const OVERVIEW =
  "Fit Foodie is a food brand identity design project focused on creating a vibrant, memorable, and appetizing visual identity. The concept combines playful typography, food-inspired elements, and bold colors to establish a distinctive brand personality that feels modern, energetic, and instantly recognizable.";

/**
 * Featured brand-identity case study, shown inside the Services page.
 * The artwork is deliberately rendered at full colour — a brand identity
 * piece has to be judged on its own palette, not the house duotone.
 */
export function BrandShowcase() {
  return (
    <section id="fit-foodie" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(31,230,7,0.16), transparent 68%)" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-volt/[0.09] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* ── headline + artwork ── */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div data-fade>
              <Eyebrow light>Featured project</Eyebrow>
            </div>

            <p className="mt-7 font-label text-[0.6rem] uppercase tracking-[0.28em] text-volt" data-fade>
              Brand Identity Design
            </p>
            <h2 className="mt-4 font-display text-[2.6rem] leading-[0.98] sm:text-[3.4rem] lg:text-[4.2rem]" data-split>
              Fit Foodie
            </h2>
            <p className="mt-6 max-w-md text-lg text-aqua/75" data-fade>
              Playful lettering, food-inspired marks and a bold orange-and-red palette —
              built to look established from the first day of trading.
            </p>

            {/* the client's own palette, documented */}
            <div className="mt-9 flex flex-wrap gap-2.5" data-stagger>
              {FITFOODIE_PALETTE.map((c) => (
                <div
                  key={c.hex}
                  className="group flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-4 transition-colors duration-500 hover:border-white/30"
                >
                  <span
                    className="h-7 w-7 shrink-0 rounded-full ring-1 ring-inset ring-white/20"
                    style={{ background: c.hex }}
                    aria-hidden="true"
                  />
                  <span className="text-left">
                    <span className="block text-[0.78rem] leading-tight text-white/85">{c.name}</span>
                    <span className="block font-label text-[0.55rem] uppercase tracking-[0.14em] text-aqua/45">{c.hex}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3" data-fade>
              <Button to="/work/fit-foodie-brand-identity" variant="volt">View the case study</Button>
              <Button to="/services/graphic-design-branding" variant="ghost">Branding service</Button>
            </div>
          </div>

          {/* artwork — full colour, never duotoned */}
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-70 blur-2xl"
              style={{ background: "radial-gradient(60% 60% at 60% 40%, rgba(31,230,7,0.2), transparent 70%)" }}
              aria-hidden="true"
            />
            <BrandImage
              src={FITFOODIE_BOARD}
              alt="Fit Foodie brand identity board — logo, colour palette, signage, business cards and stickers"
              bright
              eager
              reveal="up"
              className="relative aspect-[3/2] rounded-[28px] ring-1 ring-white/12"
            />
            <div className="pointer-events-none absolute -bottom-8 -left-4 hidden w-[46%] sm:block lg:-left-10">
              <BrandImage
                src={FITFOODIE_PACK}
                alt="Fit Foodie packaging — takeaway bag, burger box, cup sleeve, menu and stickers"
                bright
                reveal="up"
                className="aspect-[3/2] rounded-[22px] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/15"
              />
            </div>
          </div>
        </div>

        {/* ── the brief, in three parts ── */}
        <div className="mt-24 grid gap-6 lg:grid-cols-3" data-stagger>
          <article className="rounded-[28px] border border-white/10 bg-deep/50 p-8 sm:p-9">
            <span className="font-label text-[0.58rem] uppercase tracking-[0.22em] text-volt">01</span>
            <h3 className="mt-6 font-display text-2xl font-bold">Project Overview</h3>
            <p className="mt-4 leading-relaxed text-aqua/75">{OVERVIEW}</p>
          </article>

          <article className="rounded-[28px] border border-white/10 bg-deep/50 p-8 sm:p-9">
            <span className="font-label text-[0.58rem] uppercase tracking-[0.22em] text-volt">02</span>
            <h3 className="mt-6 font-display text-2xl">Design Approach</h3>
            <p className="mt-4 leading-relaxed text-aqua/75">{FITFOODIE_APPROACH}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Signage", "Business cards", "Packaging", "Promotional"].map((t) => (
                <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-[0.72rem] text-aqua/70">
                  {t}
                </span>
              ))}
            </div>
          </article>

          <article className="relative overflow-hidden rounded-[28px] border border-volt/25 bg-deep p-8 sm:p-9">
            <span
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl"
              style={{ background: "rgba(31,230,7,0.18)" }}
              aria-hidden="true"
            />
            <span className="relative font-label text-[0.58rem] uppercase tracking-[0.22em] text-volt">03</span>
            <h3 className="relative mt-6 font-display text-2xl">Deliverables</h3>
            <ul className="relative mt-5 space-y-3">
              {FITFOODIE_DELIVERABLES.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-volt text-ink">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-[0.95rem] leading-snug text-aqua/85">{d}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/work/fit-foodie-brand-identity"
              className="group relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-volt"
            >
              <span className="ulink">See every deliverable</span>
              <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
