import { forwardRef, useImperativeHandle, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/anim";
import { LOGO } from "./Logo";

export type TransitionHandle = { cover: () => Promise<void>; reveal: () => Promise<void> };

export const PageTransition = forwardRef<TransitionHandle>(function PageTransition(_, ref) {
  const green = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLImageElement>(null);

  useImperativeHandle(ref, () => ({
    cover: () =>
      new Promise<void>((resolve) => {
        if (prefersReducedMotion()) return resolve();
        gsap
          .timeline({ onComplete: () => resolve() })
          .set([green.current, dark.current], { yPercent: 100, display: "block" })
          .to(green.current, { yPercent: 0, duration: 0.42, ease: "power3.inOut" })
          .to(dark.current, { yPercent: 0, duration: 0.42, ease: "power3.inOut" }, 0.05)
          .fromTo(mark.current, { opacity: 0, scale: 0.7, rotate: -20 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.3, ease: "power3.out" }, 0.22);
      }),
    reveal: () =>
      new Promise<void>((resolve) => {
        if (prefersReducedMotion()) return resolve();
        gsap
          .timeline({
            onComplete: () => {
              gsap.set([green.current, dark.current], { display: "none" });
              resolve();
            },
          })
          .to(mark.current, { opacity: 0, scale: 0.8, duration: 0.15, ease: "power2.in" })
          .to(dark.current, { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, 0.05)
          .to(green.current, { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, 0.1);
      }),
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-[150]" aria-hidden="true">
      <div ref={green} className="absolute inset-0 hidden bg-volt" />
      <div ref={dark} className="absolute inset-0 hidden bg-ink">
        <div className="grid-lines absolute inset-0" />
        <div className="flex h-full items-center justify-center">
          <img ref={mark} src={LOGO.emblem} alt="" className="h-16 w-auto opacity-0" style={{ aspectRatio: "373 / 330" }} />
        </div>
      </div>
    </div>
  );
});