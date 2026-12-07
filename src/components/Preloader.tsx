import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/anim";
import { LOGO } from "./Logo";

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    if (prefersReducedMotion()) {
      document.documentElement.style.overflow = "";
      onDone();
      setGone(true);
      return;
    }
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.inOut" },
        onComplete: () => setGone(true),
      });
      tl.to(counter, { v: 100, duration: 2.4, ease: "power2.inOut", onUpdate: () => setCount(Math.round(counter.v)) }, 0)
        .fromTo(".pl-emblem", { clipPath: "inset(100% 0 0 0)", scale: 0.85 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.2 }, 0.1)
        .fromTo(".pl-ring", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 0.2)
        .fromTo(".pl-bar", { scaleX: 0 }, { scaleX: 1, duration: 2.3, ease: "power2.inOut" }, 0.1)
        .to(".pl-emblem-wrap", { scale: 0.6, opacity: 0, duration: 0.8, ease: "expo.in" }, 1.45)
        .to(".pl-ring", { scale: 1.6, opacity: 0, duration: 0.9, ease: "expo.in" }, 1.45)
        .fromTo(".pl-full", { clipPath: "inset(0 100% 0 0)", opacity: 1 }, { clipPath: "inset(0 0% 0 0)", duration: 1.1 }, 1.95)
        .fromTo(".pl-tag span", { y: 0, yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.05 }, 2.35)
        .fromTo(".pl-green", { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "expo.inOut" }, 3.6)
        .add(() => {
          document.documentElement.style.overflow = "";
          onDone();
        }, 3.85)
        .to(root.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, 3.75);
    }, root);
    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[200] overflow-hidden bg-ink grain" role="status" aria-label="Loading ZERVV">
      <div className="grid-lines absolute inset-0" />
      <div className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/10 blur-[120px]" />

      <div className="relative flex h-full w-full items-center justify-center">
        <div className="pl-ring absolute h-56 w-56 rounded-full border border-volt/30 sm:h-72 sm:w-72">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-volt" />
        </div>
        <div className="pl-emblem-wrap absolute">
          <img src={LOGO.emblem} alt="" className="pl-emblem h-24 w-auto sm:h-32" style={{ aspectRatio: "373 / 330" }} />
        </div>
        <div className="absolute flex flex-col items-stretch">
          <img src={LOGO.full} alt="ZERVV" className="pl-full h-12 w-auto opacity-0 sm:h-20" style={{ aspectRatio: "1600 / 330" }} />
          {/* Tagline under the wordmark, as in the official brand lockup */}
          <div className="pl-tag mt-2 flex justify-between overflow-hidden pl-[31%] text-[0.5rem] font-medium uppercase tracking-[0.14em] text-white sm:mt-3 sm:text-[0.74rem]">
            {"Where service meets perfection".split(" ").map((w, i) => (
              <span key={i} className="inline-block opacity-0">{w}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-6 bottom-8 flex items-end justify-between sm:inset-x-12 sm:bottom-12">
        <span className="eyebrow text-aqua/50">Digital Growth Agency</span>
        <span className="font-label text-5xl font-medium tabular-nums text-white sm:text-7xl">
          {count}
          <span className="text-volt">%</span>
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
        <div className="pl-bar h-full origin-left bg-volt" />
      </div>
      <div className="pl-green absolute inset-0 bg-volt" style={{ transform: "translateY(100%)" }} />
    </div>
  );
}