import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/anim";

/** Brand cursor follower — desktop / fine pointers only. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled] = useState(() => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!enabled || !dot.current) return;
    const xTo = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const yTo = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(t?.dataset.cursor ?? "");
      const hoverable = (e.target as HTMLElement)?.closest?.("a,button");
      dot.current?.classList.toggle("is-hover", !!hoverable && !t);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[300] -translate-x-1/2 -translate-y-1/2 [&.is-hover>div]:scale-[1.6] [&.is-hover>div]:bg-volt/60"
    >
      <div
        className="flex items-center justify-center rounded-full bg-volt text-ink transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ width: label ? 58 : 8, height: label ? 58 : 8 }}
      >
        {label && <span className="eyebrow text-[0.5rem] tracking-[0.12em] text-ink">{label}</span>}
      </div>
    </div>
  );
}