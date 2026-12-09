import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/anim";
import { Link } from "@/lib/router";
import { scrollToId } from "@/lib/scroll";
import { LOGO } from "./Logo";
import "./WorkShowreel.css";

/** Long directional arrow, sized in em so it scales with its heading. */
function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 24"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ width: "1.15em", height: "auto" }}
    >
      <path d="M3 12h60" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M50 3.5 62.5 12 50 20.5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Our Work — pinned scroll showreel.
 *
 * One bold ring carries the official ZERVV emblem, which sits in front of
 * everything. The ring turns with scroll while the emblem gently follows
 * the pointer in 3D. Three words arrive in sequence and never cross the mark:
 * SEE → above, OUR → beside, PORTFOLIO → below. The stage then hands off
 * to Selected Work underneath.
 *
 * GSAP writes transforms straight to the DOM — React never re-renders on
 * scroll. All sizing derives from --ring so nothing collides or clips.
 */
export function WorkShowreel() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLButtonElement>(null);
  const emblemTilt = useRef<HTMLDivElement>(null);
  const spin = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const see = useRef<HTMLDivElement>(null);
  const our = useRef<HTMLDivElement>(null);
  const folio = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;

    const words = [see.current, our.current, folio.current];
    const arrows = words.map((w) => w?.querySelector("svg") ?? null);
    const dots = rail.current ? (Array.from(rail.current.children) as HTMLElement[]) : [];
    const paintRail = (active: number) => {
      dots.forEach((d, i) => {
        const on = i <= active;
        d.style.width = on ? "30px" : "10px";
        d.style.background = on ? "#1fe607" : "rgba(223,242,245,0.22)";
        d.style.boxShadow = i === active ? "0 0 12px rgba(31,230,7,0.7)" : "none";
      });
    };

    /* Reduced motion — one static composition, no pin, no scrub. */
    if (prefersReducedMotion()) {
      root.style.height = "auto";
      gsap.set(words, { autoAlpha: 1, xPercent: 0, yPercent: 0 });
      gsap.set(arrows, { scaleX: 1, autoAlpha: 1 });
      gsap.set(stage.current, { scale: 1 });
        if (cue.current) cue.current.style.display = "none";
      paintRail(3);
      return;
    }

    /* Nothing is written on arrival — the ring alone. Each word is earned
       by its own stretch of scroll: SEE, then OUR, then PORTFOLIO. */
    gsap.set(see.current, { autoAlpha: 0, yPercent: 45 });
    gsap.set(our.current, { autoAlpha: 0, xPercent: 14 });
    gsap.set(folio.current, { autoAlpha: 0, yPercent: -45 });
    gsap.set(arrows, { scaleX: 0, autoAlpha: 0, transformOrigin: "left center" });
    gsap.set(stage.current, { scale: 0.95 });
    paintRail(0);

    const ctx = gsap.context(() => {
      // idle: one right-to-left revolution every two minutes
      gsap.to(spin.current, { rotate: -360, duration: 120, repeat: -1, ease: "none" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            paintRail(p < 0.05 ? 0 : p < 0.39 ? 1 : p < 0.69 ? 2 : 3);
            if (cue.current) cue.current.style.opacity = String(Math.max(0, 1 - p * 8));
          },
        },
      });

      /* Bold ring turns with the wheel; emblem counter-turns to stay upright. */
      tl.to(ring.current, { rotate: -360, duration: 3 }, 0);
      tl.to(stage.current, { scale: 1.02, duration: 3 }, 0);

      /* Scroll 1 — SEE rises above the ring, then lifts away. */
      tl.to(see.current, { autoAlpha: 1, yPercent: 0, duration: 0.38 }, 0.18)
        .to(arrows[0], { scaleX: 1, autoAlpha: 1, duration: 0.28 }, 0.36)
        .to(see.current, { autoAlpha: 0, yPercent: -50, duration: 0.28 }, 1.06)
        .to(arrows[0], { autoAlpha: 0, duration: 0.24 }, 1.06);

      /* Scroll 2 — OUR slides in beside the ring. */
      tl.to(our.current, { autoAlpha: 1, xPercent: 0, duration: 0.32 }, 0.96)
        .to(arrows[1], { scaleX: 1, autoAlpha: 1, duration: 0.28 }, 1.12)
        .to(our.current, { autoAlpha: 0, xPercent: 10, duration: 0.28 }, 1.96)
        .to(arrows[1], { autoAlpha: 0, duration: 0.24 }, 1.96);

      /* Scroll 3 — PORTFOLIO settles below and holds for the handoff. */
      tl.to(folio.current, { autoAlpha: 1, yPercent: 0, duration: 0.36 }, 1.86)
        .to(arrows[2], { scaleX: 1, autoAlpha: 1, duration: 0.3 }, 2.02)
        .to(folio.current, { autoAlpha: 1, duration: 0.6 }, 2.4);
    }, root);

    /* A restrained 3D tilt follows the pointer over the emblem. */
    let move: ((e: PointerEvent) => void) | null = null;
    let leave: (() => void) | null = null;
    const target = orbit.current;
    const pointerArea = stage.current;
    const lens = target?.querySelector<HTMLElement>(".reel-lens");
    if (target && pointerArea && lens && emblemTilt.current && window.matchMedia("(pointer: fine)").matches) {
      const xTo = gsap.quickTo(target, "x", { duration: 0.7, ease: "power3" });
      const yTo = gsap.quickTo(target, "y", { duration: 0.7, ease: "power3" });
      const lensRx = gsap.quickTo(lens, "rotationX", { duration: 0.7, ease: "power3" });
      const lensRy = gsap.quickTo(lens, "rotationY", { duration: 0.7, ease: "power3" });
      const rx = gsap.quickTo(emblemTilt.current, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(emblemTilt.current, "rotationY", { duration: 0.6, ease: "power3" });
      move = (e: PointerEvent) => {
        const r = pointerArea.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        const tiltX = (0.5 - py) * 40;
        const tiltY = (px - 0.5) * 40;
        xTo((px - 0.5) * 48);
        yTo((py - 0.5) * 48);
        lensRy(tiltY);
        lensRx(tiltX);
        ry(-tiltY * 0.2);
        rx(-tiltX * 0.2);
      };
      leave = () => {
        xTo(0);
        yTo(0);
        lensRx(0);
        lensRy(0);
        rx(0);
        ry(0);
      };
      pointerArea.addEventListener("pointermove", move);
      pointerArea.addEventListener("pointerleave", leave);
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      if (pointerArea && move) pointerArea.removeEventListener("pointermove", move);
      if (pointerArea && leave) pointerArea.removeEventListener("pointerleave", leave);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrap} role="region" aria-label="See our portfolio" className="reel relative bg-ink">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        {/* atmosphere */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="grid-lines absolute inset-0" />
          <div className="absolute left-1/2 top-1/2 h-[58vmin] w-[58vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/[0.06] blur-[130px]" />
          <div className="absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-volt/[0.03] blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>

        {/* page context — replaces the old hero, keeps the route orientated */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 pt-24 sm:px-8 sm:pt-28 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-aqua/60">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/25">/</span>
            <span className="text-volt">Our Work</span>
          </nav>
          <h1 className="sr-only">Our Work — see the ZERVV portfolio</h1>
        </div>

        {/* stage */}
        <div className="reel-persp relative z-10 grid flex-1 place-items-center px-5 pb-16 sm:px-8">
          <div className="reel-tilt relative grid place-items-center">
            <div ref={stage} className="reel-stage">
              {/* SEE → above */}
              <div ref={see} className="reel-see reel-word font-display text-white">
                <span>SEE</span>
                <Arrow className="shrink-0 text-volt" />
              </div>

              {/* ── the lens: hover locks the aperture onto the mark ── */}
              <button
                type="button"
                ref={orbit}
                data-hover="false"
                aria-label="View selected work"
                onPointerEnter={() => orbit.current?.setAttribute("data-hover", "true")}
                onPointerLeave={() => orbit.current?.setAttribute("data-hover", "false")}
                onFocus={() => orbit.current?.setAttribute("data-hover", "true")}
                onBlur={() => orbit.current?.setAttribute("data-hover", "false")}
                onClick={() => scrollToId("selected-work")}
                className="reel-orbit relative block aspect-square w-full cursor-pointer appearance-none border-0 bg-transparent p-0 will-change-transform"
              >
                <span className="reel-lens absolute inset-0 block">
                {/* ring + emblem share one slow right-to-left turn */}
                <div ref={spin} className="absolute inset-0 will-change-transform">
                  {/* the torus: cross-section shading + rim light + specular */}
                  <div ref={ring} className="absolute inset-0 will-change-transform" aria-hidden="true">
                    <div className="reel-boldring absolute inset-0 rounded-full" />
                    <div className="torus-body absolute inset-0 rounded-full" />
                    <div className="torus-rim-out absolute inset-0 rounded-full" />
                  </div>
                </div>

                {/* ZERVV emblem — static, upright, seated inside the torus */}
                <div className="pointer-events-none absolute inset-0 grid place-items-center [perspective:700px]">
                  <div ref={emblemTilt} className="reel-emblem-tilt">
                    <div className="reel-disc relative grid aspect-square place-items-center overflow-hidden rounded-full bg-deep">
                      <img
                        src={LOGO.emblem}
                        alt="ZERVV"
                        width={132}
                        height={117}
                        decoding="async"
                        draggable={false}
                        className="relative w-[58%] select-none"
                        style={{ aspectRatio: "373 / 330" }}
                      />
                    </div>
                  </div>
                </div>

                {/* one hairline ring draws around the plate on hover */}
                <svg
                  className="reel-iris pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="reel-focus"
                    cx="100" cy="100" r="82"
                    stroke="#1fe607" strokeWidth="1" strokeDasharray="515" strokeDashoffset="515"
                  />
                </svg>

                <span className="reel-pill pointer-events-none absolute left-1/2 grid -translate-x-1/2 place-items-center rounded-full bg-volt font-label font-semibold tracking-[0.2em] text-ink">
                  <span className="reel-pill-b col-start-1 row-start-1 whitespace-nowrap">VIEW WORK</span>
                </span>
                </span>
              </button>

              {/* OUR → beside the ring, never over it */}
              <div ref={our} className="reel-our reel-word font-display">
                <span>OUR</span>
                <Arrow className="shrink-0 text-volt" />
              </div>

              {/* PORTFOLIO → below */}
              <div ref={folio} className="reel-folio reel-word font-display text-white">
                <span>PORTFOLIO</span>
                <Arrow className="shrink-0 text-volt" />
              </div>
            </div>
          </div>
        </div>

        {/* one bottom bar: instruction above, progress below — never overlapping */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-3">
          <p
            ref={cue}
            className="reel-cue flex items-center gap-2.5 font-label text-[0.55rem] uppercase tracking-[0.28em] text-aqua/65"
          >
            <span className="reel-cue-dot inline-block h-1.5 w-1.5 rounded-full bg-volt" aria-hidden="true" />
            Scroll to reveal
          </p>
          <div ref={rail} className="flex items-center gap-2" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-1 rounded-full"
                style={{
                  width: i === 0 ? 30 : 10,
                  background: i === 0 ? "#1fe607" : "rgba(223,242,245,0.22)",
                  transition: "width .5s var(--ease-expo), background-color .5s var(--ease-expo), box-shadow .5s var(--ease-expo)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
