import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const num = (v: string | undefined, d: number) => (v === undefined || v === "" ? d : parseFloat(v));

/**
 * Scans a page root for data-attributes and wires up GSAP animations.
 * Returns a cleanup function that reverts everything.
 */
export function initAnimations(root: HTMLElement): () => void {
  if (prefersReducedMotion()) return () => {};

  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    const q = <T extends Element = HTMLElement>(sel: string): T[] => Array.from(root.querySelectorAll<T>(sel));

    // --- Cinematic hero text (plays immediately) ---
    q<HTMLElement>("[data-hero]").forEach((el) => {
      gsap.from(el.querySelectorAll(".sw-i"), {
        yPercent: 125,
        rotate: 4,
        scale: 0.96,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.075,
        delay: num(el.dataset.delay, 0.15),
      });
    });
    q<HTMLElement>("[data-hero-fade]").forEach((el) => {
      gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: "power3.out", delay: num(el.dataset.delay, 0.7) * 0.75 });
    });

    // --- Scroll-triggered split headlines ---
    q<HTMLElement>("[data-split]").forEach((el) => {
      gsap.from(el.querySelectorAll(".sw-i"), {
        yPercent: 120,
        rotate: 4,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.035,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    // --- Scrubbed word highlight (Flowrix style) ---
    q<HTMLElement>("[data-scrub-text]").forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll(".sw-plain"),
        { opacity: 0.16 },
        { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
      );
    });

    // --- Fade up ---
    q<HTMLElement>("[data-fade]").forEach((el) => {
      gsap.from(el, {
        y: num(el.dataset.y, 48),
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: num(el.dataset.delay, 0),
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });

    // --- Staggered children ---
    q<HTMLElement>("[data-stagger]").forEach((el) => {
      gsap.from(el.children, {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: num(el.dataset.stagger, 0.08),
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    // --- Image mask reveal ---
    q<HTMLElement>("[data-img-reveal]").forEach((el) => {
      const img = el.querySelector("img");
      const dir = el.dataset.imgReveal || "up";
      const from = dir === "left" ? "inset(0 100% 0 0)" : dir === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
      tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
      if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
    });

    // --- Parallax ---
    q<HTMLElement>("[data-parallax]").forEach((el) => {
      const speed = num(el.dataset.parallax, 15);
      gsap.fromTo(
        el,
        { yPercent: -speed },
        { yPercent: speed, ease: "none", scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    // --- Scale on scroll (portfolio images) ---
    q<HTMLElement>("[data-zoom]").forEach((el) => {
      gsap.fromTo(el, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // --- Animated section separators ---
    q<HTMLElement>("[data-line]").forEach((el) => {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%" } });
    });

    // --- Count-up numbers ---
    q<HTMLElement>("[data-count]").forEach((el) => {
      const target = num(el.dataset.count, 0);
      const o = { v: 0 };
      el.textContent = "0";
      gsap.to(o, {
        v: target,
        duration: 2.2,
        ease: "expo.out",
        onUpdate: () => {
          el.textContent = String(Math.round(o.v));
        },
        onComplete: () => {
          el.textContent = String(target);
        },
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    // --- Draw SVG paths ---
    q<SVGPathElement>("[data-draw]").forEach((p) => {
      if (typeof p.getTotalLength !== "function") return;
      const len = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.4, ease: "expo.inOut", delay: num(p.dataset.delay, 0.4) });
    });

    // --- Progress line (scrubbed) ---
    q<HTMLElement>("[data-progress]").forEach((el) => {
      gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: el.parentElement || el, start: "top 70%", end: "bottom 60%", scrub: true } });
    });

    // --- Desktop-only: pinned horizontal scroll + stacking cards ---
    mm.add("(min-width: 1024px)", () => {
      q<HTMLElement>("[data-hscroll]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
        if (!track) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + dist(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      const cards = q<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card.firstElementChild, {
          scale: 0.9,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
        });
      });
    });
  }, root);

  // Refresh after images load so trigger positions are accurate
  let t: number | undefined;
  const refresh = () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  const imgs = Array.from(root.querySelectorAll("img"));
  imgs.forEach((img) => !img.complete && img.addEventListener("load", refresh, { once: true }));
  document.fonts?.ready.then(refresh);
  refresh();

  return () => {
    window.clearTimeout(t);
    imgs.forEach((img) => img.removeEventListener("load", refresh));
    ctx.revert();
    mm.revert();
  };
}