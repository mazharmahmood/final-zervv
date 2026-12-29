import { useEffect, useRef, useState } from "react";
import { Check, CheckCheck } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { INDUSTRIES, SERVICES, categoryByKey, categoryPageSlug, platformSlug, servicesIn, type Service } from "@/data/site";
import { BROCHURE_PROJECTS, GRAPHIC_DESIGN_PROJECTS } from "@/data/GraphicDesignportfolio";
import { LOGO_DESIGN_PROJECTS } from "@/data/LogoDesignportfolio";
import { SOCIAL_MEDIA_CASES } from "@/data/SocialMediaportfolio";
import { UI_UX_PROJECTS } from "@/data/UiUxportfolio";
import { CTASection, PageHero } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { INDUSTRY_ICONS, SERVICE_ICONS } from "@/components/icons";
import { MarketingPlanCTA } from "@/components/MarketingPlanCTA";
import { AIMarketingHeroAnimation } from "@/components/AIMarketingHeroAnimation";
import { AIAutomationHeroAnimation } from "@/components/AIAutomationHeroAnimation";
import { AIAgentsHeroAnimation } from "@/components/AIAgentsHeroAnimation";
import { IndustrySpecificAIHeroAnimation } from "@/components/IndustrySpecificAIHeroAnimation";
import { Button, Eyebrow, SectionHeading, SplitText } from "@/components/ui";
import { PaidMediaTrustSection } from "@/components/ClientLogoMarquee";
import { ServiceProcessSection } from "@/components/ServiceProcessSection";
import ninayuunLogo from "@/assets/industries/ecommerce/ninayuun.svg";
import hiveFoodsGroupLogo from "@/assets/industries/food-beverage/hive-foods-group.webp";

type PaidMediaServiceSlug = "lead-generation" | "paid-advertising" | "account-based-marketing";
type TimelinePhase = { period: string; title: string; description: string };
type PaidMediaTimeline = { intro: string; phases: TimelinePhase[]; timeCommitment?: string };

const PAID_MEDIA_TIMELINES: Record<PaidMediaServiceSlug, PaidMediaTimeline> = {
  "lead-generation": {
    intro: "A lead engine does not need a quarter of setup. First qualified leads land in the first month.",
    phases: [
      { period: "Week 1-2", title: "Audit & plan", description: "Offer, funnel, tracking and CRM audit; lead definition agreed with sales; platform mix and budget split." },
      { period: "Week 3-4", title: "Build", description: "Landing pages, forms, scoring model, routing and SLAs, first campaigns live." },
      { period: "Month 2", title: "Qualify & learn", description: "Scores calibrated against sales feedback, values back to the platforms, creative testing weekly." },
      { period: "Month 3+", title: "Scale", description: "Budget to the winning platforms and markets, new offers, monthly revenue review." },
    ],
  },
  "paid-advertising": {
    intro: "Build a performance marketing program that launches with clear targets and improves through real campaign data.",
    phases: [
      { period: "Week 1-2", title: "Audit & plan", description: "Review accounts, audiences, tracking and budgets; agree on goals and success metrics." },
      { period: "Week 3-4", title: "Launch", description: "Build campaigns, landing pages and conversion tracking, then launch the first tests." },
      { period: "Month 2", title: "Optimize", description: "Compare channel and creative performance, improve targeting and shift spend toward results." },
      { period: "Month 3+", title: "Scale", description: "Grow winning campaigns into new audiences and markets with ongoing testing and reporting." },
    ],
    timeCommitment: "Your time: one kickoff workshop, weekly 30-minute reviews and timely feedback on campaign creative.",
  },
  "account-based-marketing": {
    intro: "Turn a focused list of high-value accounts into coordinated engagement and measurable pipeline.",
    phases: [
      { period: "Week 1-2", title: "Align & plan", description: "Agree on target accounts, buying groups, qualification signals and sales hand-offs." },
      { period: "Week 3-4", title: "Build", description: "Create account segments, tailored messages, campaign journeys and tracking." },
      { period: "Month 2", title: "Engage & learn", description: "Activate the first account plays, review engagement with sales and refine messaging." },
      { period: "Month 3+", title: "Expand", description: "Scale the approaches working best and develop the next account cohort together." },
    ],
  },
};

const LEAD_CHANNELS = [
  { name: "Google Ads", title: "Google Ads.", subtitle: "Capture demand the moment it searches." },
  { name: "TikTok Ads", title: "TikTok Ads.", subtitle: "Turn attention into cultural demand." },
  { name: "LinkedIn Ads", title: "LinkedIn Ads.", subtitle: "Precision targeting for fresh pipeline." },
  { name: "ChatGPT Ads", title: "ChatGPT Ads.", subtitle: "Be the answer, not the ad." },
];
const LEAD_CHANNEL_ROTATION_MS = 4500;
const MARKETING_PLAN_CTA_SLUGS = new Set([
  "graphic-design-branding",
  "social-media-design",
  "brochures",
  "advertising-creatives",
  "logo-design",
  "video-editing",
]);
const AI_PAGES_WITH_SHARED_CTA = new Set([
  "ai-marketing",
  "marketing-automation",
  "ai-agents",
  "industry-specific-ai",
]);

function isPaidMediaServiceSlug(slug: string): slug is PaidMediaServiceSlug {
  return slug in PAID_MEDIA_TIMELINES;
}

export function LeadQualificationFunnel() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const stage = card.querySelector<HTMLElement>(".funnel-stage");
    const ai = card.querySelector<HTMLElement>(".funnel-ai");
    const exit = card.querySelector<SVGCircleElement>("#funnel-exit");
    const dotsGroup = card.querySelector<SVGGElement>("#funnel-dots");
    const circles = Array.from(card.querySelectorAll<HTMLElement>(".funnel-call"));
    if (!stage || !ai || !exit || !dotsGroup) return;

    const cfg = {
      loop: 11,
      burstGap: 1,
      stagger: 0.12,
      travel: 1.6,
      firstExit: 1.9,
      exitGap: 1,
      exitTravel: 0.6,
      spin: 0.5,
      fadeAt: 10,
      fadeLen: 0.6,
      count: 7,
    };
    const ns = "http://www.w3.org/2000/svg";
    const paths = [0, 1, 2].map((i) => card.querySelector<SVGPathElement>(`#funnel-p${i}`)!);
    const lens = paths.map((path) => path.getTotalLength());
    const outPath = card.querySelector<SVGPathElement>("#funnel-out")!;
    const outLength = outPath.getTotalLength();
    const mod = (value: number, length: number) => ((value % length) + length) % length;
    const ease = (value: number) => value * 0.7 + (0.5 - Math.cos(Math.PI * value) / 2) * 0.3;
    const setState = (circle: HTMLElement, state: string) => {
      circle.className = `funnel-call ${state}`;
    };

    const bursts = Math.round(cfg.loop / cfg.burstGap);
    const dots: Array<{ el: SVGCircleElement; path: number; start: number }> = [];
    for (let i = 0; i < bursts * 3; i++) {
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("r", "6");
      dot.setAttribute("fill", "rgba(223,242,245,.42)");
      dot.setAttribute("opacity", "0");
      dotsGroup.appendChild(dot);
      dots.push({
        el: dot,
        path: i % 3,
        start: Math.floor(i / 3) * cfg.burstGap + (i % 3) * cfg.stagger,
      });
    }

    circles.forEach((circle, index) => {
      circle.style.left = `${32 + index * 100}px`;
    });

    const fit = () => {
      stage.style.transform = `scale(${card.clientWidth / 850})`;
    };
    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(card);
    fit();

    let time = 0;
    let last = 0;
    let raf = 0;
    let visible = true;

    const render = (t: number) => {
      let pulse = 0;
      dots.forEach((dot) => {
        const age = mod(t - dot.start, cfg.loop);
        const progress = age / cfg.travel;
        if (progress >= 0 && progress < 1) {
          const point = paths[dot.path].getPointAtLength(lens[dot.path] * ease(progress));
          const fadeIn = Math.min(1, progress / 0.12);
          const fadeOut = progress > 0.9 ? (1 - progress) / 0.1 : 1;
          dot.el.setAttribute("cx", String(point.x));
          dot.el.setAttribute("cy", String(point.y));
          dot.el.setAttribute("r", String(progress > 0.9 ? 3 + 3 * fadeOut : 6));
          dot.el.setAttribute("opacity", String(fadeIn * fadeOut));
        } else {
          dot.el.setAttribute("opacity", "0");
        }
        const since = mod(t - dot.start - cfg.travel, cfg.loop);
        if (since < 0.5) pulse = Math.max(pulse, 1 - since / 0.5);
      });
      ai.style.setProperty("--funnel-pulse", pulse.toFixed(3));

      let exitVisible = false;
      for (let index = 0; index < cfg.count; index++) {
        const departure = cfg.firstExit + index * cfg.exitGap;
        const progress = (t - departure) / cfg.exitTravel;
        if (progress >= 0 && progress < 1) {
          const point = outPath.getPointAtLength(outLength * (1 - Math.pow(1 - progress, 2)));
          exit.setAttribute("cx", String(point.x));
          exit.setAttribute("cy", String(point.y));
          exit.setAttribute("opacity", progress > 0.85 ? String((1 - progress) / 0.15) : "1");
          exitVisible = true;
        }
        const arrive = departure + cfg.exitTravel;
        let state = "";
        if (t >= cfg.fadeAt) state = t < cfg.fadeAt + cfg.fadeLen ? "fade" : "";
        else if (t >= arrive + cfg.spin) state = "done";
        else if (t >= arrive) state = "active";
        setState(circles[index], state);
      }
      if (!exitVisible) exit.setAttribute("opacity", "0");
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      render(cfg.fadeAt - 0.1);
      circles.forEach((circle) => setState(circle, "done"));
      card.querySelectorAll<HTMLElement>(".funnel-ghost").forEach((ghost) => {
        ghost.style.animation = "none";
      });
      return () => resizeObserver.disconnect();
    }

    const tick = (now: number) => {
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time = (time + dt) % cfg.loop;
      render(time);
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0.1 });
    observer.observe(card);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style>{`
        /* Lead qualification funnel — ZERVV palette */
        .lead-funnel-card {
          position: relative;
          width: 100%;
          max-width: 850px;
          aspect-ratio: 850 / 914;
          border-radius: 32px;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 100%, rgba(31,230,7,.11), transparent 48%),
            linear-gradient(180deg, #092228 0%, #092228 45%, #0c3640 80%, #0c3640 100%);
          color: #fff;
          font-family: var(--font-sans, "Satoshi", sans-serif);
          letter-spacing: -.01em;
          isolation: isolate;
          box-shadow: 0 30px 90px rgba(9,34,40,.18);
        }
        .lead-funnel-card::after {
          position: absolute;
          z-index: 4;
          inset: 0;
          pointer-events: none;
          content: "";
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E");
          opacity: .06;
          mix-blend-mode: screen;
        }
        .funnel-stage {
          position: absolute;
          left: 0;
          top: 0;
          width: 850px;
          height: 914px;
          transform-origin: 0 0;
          color: #fff;
        }
        .funnel-ghost {
          position: absolute;
          border-radius: 50%;
          background: rgba(223,242,245,.22);
          filter: blur(1.5px);
          opacity: .5;
          animation: funnel-drift 9s ease-in-out infinite alternate;
        }
        .funnel-ghost.g1 { left: 172px; top: 446px; width: 14px; height: 14px; }
        .funnel-ghost.g2 { left: 114px; top: 472px; width: 14px; height: 14px; animation-delay: -4s; opacity: .25; }
        .funnel-ghost.g3 { left: 690px; top: 300px; width: 10px; height: 10px; animation-delay: -2s; opacity: .25; filter: blur(3px); }
        .funnel-flow {
          position: absolute;
          inset: 0;
          width: 850px;
          height: 914px;
          overflow: visible;
        }
        .funnel-flow path {
          fill: none;
          stroke: rgba(223,242,245,.25);
          stroke-width: 1.5;
        }
        .funnel-source {
          position: absolute;
          top: 61px;
          height: 50px;
          display: flex;
          align-items: center;
          transform: translateX(-50%);
          padding: 0 20px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 999px;
          background: #092228;
          color: #fff;
          font-size: 17px;
          font-weight: 600;
          white-space: nowrap;
        }
        .funnel-ai {
          position: absolute;
          left: 237px;
          top: 396px;
          z-index: 3;
          width: 375px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 33px;
          border-radius: 33px;
          background: #fff;
          color: #092228;
          transform: scale(calc(1 + var(--funnel-pulse,0) * .03));
          box-shadow: 0 0 calc(var(--funnel-pulse,0) * 46px) calc(var(--funnel-pulse,0) * 6px) rgba(31,230,7,calc(var(--funnel-pulse,0) * .55));
        }
        .funnel-ai b { font-size: 19px; font-weight: 500; }
        .funnel-ai small { color: rgba(9,34,40,.55); font-size: 14px; font-weight: 500; }
        .funnel-panel {
          position: absolute;
          left: 75px;
          top: 639px;
          width: 700px;
          height: 213px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 24px;
          background: rgba(255,255,255,.08);
          -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
        }
        .funnel-panel h3 {
          position: absolute;
          left: 34px;
          top: 38px;
          margin: 0;
          font-size: 19px;
          font-weight: 600;
        }
        .funnel-call {
          position: absolute;
          top: 117px;
          width: 36px;
          height: 36px;
          border: 1px solid rgba(255,255,255,.3);
          border-radius: 50%;
          transition: background .3s var(--ease-expo), border-color .3s var(--ease-expo), opacity .5s var(--ease-expo);
        }
        .funnel-call .funnel-orb {
          position: absolute;
          inset: -1px;
          border-radius: 50%;
          opacity: 0;
          animation: funnel-spin 1s linear infinite;
        }
        .funnel-call .funnel-orb::before {
          position: absolute;
          left: 3px;
          top: 3px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #fff;
          content: "";
        }
        .funnel-call svg {
          position: absolute;
          inset: -1px;
          width: 36px;
          height: 36px;
          opacity: 0;
          transform: scale(.4);
        }
        .funnel-call svg path {
          fill: none;
          stroke: #092228;
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .funnel-call.active { border-color: rgba(255,255,255,.5); }
        .funnel-call.active .funnel-orb { opacity: 1; }
        .funnel-call.done {
          border-color: #fff;
          background: #fff;
          animation: funnel-halo .9s var(--ease-expo);
        }
        .funnel-call.done svg {
          opacity: 1;
          transform: scale(1);
          transition: transform .3s cubic-bezier(.34,1.56,.64,1), opacity .15s;
        }
        .funnel-call.fade {
          border-color: #fff;
          background: #fff;
          opacity: 0;
        }
        @keyframes funnel-drift { from { transform: translate(0,0); } to { transform: translate(10px,-16px); } }
        @keyframes funnel-spin { to { transform: rotate(360deg); } }
        @keyframes funnel-halo { 0% { box-shadow: 0 0 0 0 rgba(255,255,255,.35); } 100% { box-shadow: 0 0 0 12px rgba(255,255,255,0); } }
        @media (max-width: 640px) {
          .lead-funnel-card { border-radius: 24px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .funnel-ghost,
          .funnel-call.done,
          .funnel-call .funnel-orb { animation: none; }
          .funnel-call,
          .funnel-call svg { transition: none; }
        }
      `}</style>
      <div
        ref={cardRef}
        className="lead-funnel-card"
        role="img"
        aria-label="Lead qualification funnel: Search, Social and AI answers flow into AI qualification before qualified leads become sales calls."
      >
        <div className="funnel-stage">
          <i className="funnel-ghost g1" />
          <i className="funnel-ghost g2" />
          <i className="funnel-ghost g3" />

          <svg className="funnel-flow" viewBox="0 0 850 914" aria-hidden="true">
            <path id="funnel-p0" d="M187 112 C187 262 425 236 425 396" />
            <path id="funnel-p1" d="M425 112 L425 396" />
            <path id="funnel-p2" d="M662 112 C662 262 425 236 425 396" />
            <path id="funnel-out" d="M425 461 L425 639" />
            <circle cx="425" cy="388" r="6" fill="rgba(223,242,245,.42)" />
            <g id="funnel-dots" />
            <circle id="funnel-exit" r="6" fill="#fff" opacity="0" style={{ filter: "drop-shadow(0 0 6px rgba(223,242,245,.7))" }} />
          </svg>

          <div className="funnel-source" style={{ left: 187 }}>Search</div>
          <div className="funnel-source" style={{ left: 425 }}>Social</div>
          <div className="funnel-source" style={{ left: 662 }}>AI answers</div>

          <div className="funnel-ai" aria-hidden="true">
            <b>AI qualification</b>
            <small>&lt; 1 sec</small>
          </div>

          <div className="funnel-panel" aria-hidden="true">
            <h3>Sales calls</h3>
            <div>
              {Array.from({ length: 7 }, (_, index) => (
                <div className="funnel-call" key={index}>
                  <span className="funnel-orb" />
                  <svg viewBox="0 0 36 36" aria-hidden="true">
                    <path d="M11 18.5l5 5 9-10.5" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const ABM_LEADS = [
  { path: 0, arrive: 2.2 },
  { path: 1, arrive: 4.2 },
  { path: 2, arrive: 6.2 },
] as const;
const ABM_ACCOUNT_DROP_START = 6.2;
const ABM_ACCOUNT_DROP_GAP = 0.8;
const ABM_ACCOUNT_DROP_DURATION = 0.45;
const ABM_REMAINING_START = 9;
const ABM_REMAINING_ROW_GAP = 1.6;
const ABM_COMMITTEE_STEP = 0.6;
const ABM_READY_DELAY = 1.35;

function PerformanceMarketingAnimation() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const stage = card.querySelector<HTMLElement>(".performance-animation-stage");
    const content = card.querySelector<HTMLElement>(".performance-animation-content");
    const revenuePath = card.querySelector<SVGPathElement>(".performance-revenue");
    const spendPath = card.querySelector<SVGPathElement>(".performance-spend");
    const areaPath = card.querySelector<SVGPathElement>(".performance-area");
    const point = card.querySelector<SVGCircleElement>(".performance-point");
    const ring = card.querySelector<SVGCircleElement>(".performance-point-ring");
    const tip = card.querySelector<SVGGElement>(".performance-tip");
    const bars = Array.from(card.querySelectorAll<HTMLElement>(".performance-allocation-fill"));
    const values = Array.from(card.querySelectorAll<HTMLElement>(".performance-allocation-value"));
    const roas = card.querySelector<HTMLElement>(".performance-roas");
    const cpa = card.querySelector<HTMLElement>(".performance-cpa");
    const calls = card.querySelector<HTMLElement>(".performance-calls");
    const chips = Array.from(card.querySelectorAll<HTMLElement>(".performance-chip"));

    if (!stage || !content || !revenuePath || !spendPath || !areaPath || !point || !ring || !tip) return;

    const fit = () => {
      stage.style.transform = `scale(${card.clientWidth / 850})`;
    };
    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(card);
    fit();

    const loop = 10.6;
    const allocations = [
      { from: 34, to: 46 },
      { from: 33, to: 34 },
      { from: 33, to: 20 },
    ];
    const smooth = (value: number) => value * value * (3 - 2 * value);
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    let time = 0;
    let last = 0;
    let frame = 0;
    let observer: IntersectionObserver | undefined;

    const line = (curve: (u: number) => number, progress: number) => {
      const steps = 60;
      let path = "";
      let lastX = 30;
      let lastY = 350;
      for (let index = 0; index <= progress * (steps - 1); index++) {
        const u = index / (steps - 1);
        const x = 30 + u * 670;
        const y = 350 - curve(u) * 260;
        path += `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
        lastX = x;
        lastY = y;
      }
      return { path, x: lastX, y: lastY };
    };

    const revenue = (u: number) => 0.2 + 0.72 * Math.pow(u, 1.5) + 0.028 * u * Math.sin(u * 17);
    const spend = (u: number) => 0.22 + 0.16 * u + 0.012 * Math.sin(u * 11);

    const render = (t: number) => {
      const progress = smooth(clamp((t - 0.5) / 5.8));
      const revenueLine = line(revenue, progress);
      const spendLine = line(spend, progress);
      revenuePath.setAttribute("d", revenueLine.path);
      spendPath.setAttribute("d", spendLine.path);
      areaPath.setAttribute("d", `${revenueLine.path}L${revenueLine.x.toFixed(1)} 350L30 350Z`);
      point.setAttribute("cx", revenueLine.x.toFixed(1));
      point.setAttribute("cy", revenueLine.y.toFixed(1));
      ring.setAttribute("cx", revenueLine.x.toFixed(1));
      ring.setAttribute("cy", revenueLine.y.toFixed(1));
      ring.setAttribute("r", String(14 + 4 * Math.sin(t * 5)));

      if (roas) roas.textContent = `${(1 + 3.8 * progress).toFixed(1)}x`;
      if (cpa) cpa.textContent = `$${Math.round(48 - 27 * progress)}`;
      if (calls) calls.textContent = String(Math.round(126 * progress));
      tip.setAttribute("opacity", progress > 0.985 ? "1" : "0");
      tip.setAttribute("transform", `translate(${revenueLine.x - 118} ${revenueLine.y - 20})`);
      chips.forEach((chip) => chip.classList.toggle("is-active", progress > 0.985));

      const allocationProgress = smooth(clamp((t - 3) / 2.6));
      allocations.forEach((allocation, index) => {
        const value = allocation.from + (allocation.to - allocation.from) * allocationProgress;
        if (bars[index]) bars[index].style.width = `${(value / 60) * 100}%`;
        if (values[index]) values[index].textContent = `${Math.round(value)}%`;
      });

      let opacity = 1;
      if (t >= 8.9) opacity = Math.max(0.12, 1 - (t - 8.9) / 0.7);
      else if (t < 0.5) opacity = 0.12 + 0.88 * (t / 0.5);
      content.style.opacity = opacity.toFixed(3);
    };

    const tick = (now: number) => {
      time = (time + Math.min(0.05, (now - last) / 1000)) % loop;
      last = now;
      render(time);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(8.8);
    } else {
      observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop(), { threshold: 0.1 });
      observer.observe(card);
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      observer?.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        .performance-animation-card {
          position: relative;
          width: 100%;
          max-width: 700px;
          aspect-ratio: 850 / 914;
          overflow: hidden;
          border-radius: 30px;
          background:
            radial-gradient(ellipse at 50% 88%, rgba(31, 230, 7, .16), transparent 58%),
            linear-gradient(180deg, #092228 0%, #0c3640 68%, #123d3b 100%);
          color: #fff;
          box-shadow: 0 30px 90px rgba(9, 34, 40, .2);
        }
        .performance-animation-stage {
          position: absolute;
          inset: 0 auto auto 0;
          width: 850px;
          height: 914px;
          transform-origin: 0 0;
          font-family: var(--font-sans, "Satoshi", sans-serif);
        }
        .performance-animation-content { position: absolute; inset: 0; }
        .performance-dashboard-title { position: absolute; left: 60px; top: 22px; font-size: 18px; font-weight: 600; }
        .performance-live {
          position: absolute; right: 60px; top: 24px; display:flex; align-items:center; gap:8px;
          font-size:13px; color:rgba(223,242,245,.75);
        }
        .performance-live i { width:8px; height:8px; border-radius:50%; background:var(--color-volt); animation:performance-blink 1.4s ease-in-out infinite; }
        @keyframes performance-blink { 50% { opacity:.25; } }
        .performance-kpi {
          position:absolute; top:64px; width:230px; height:126px; border-radius:20px;
          border:1px solid rgba(223,242,245,.18); background:rgba(223,242,245,.09); padding:22px;
          backdrop-filter:blur(12px);
        }
        .performance-kpi small { display:block; font-size:14px; color:rgba(223,242,245,.68); }
        .performance-kpi b { display:block; margin-top:14px; font-size:46px; line-height:1; letter-spacing:-.03em; }
        .performance-chip {
          position:absolute; right:16px; top:16px; padding:5px 10px; border-radius:999px;
          background:rgba(31,230,7,.16); color:#74ff5e; font-size:12px; font-weight:600; opacity:0; transition:opacity .4s;
        }
        .performance-chip.is-active { opacity:1; }
        .performance-panel {
          position:absolute; left:60px; width:730px; border:1px solid rgba(223,242,245,.18);
          border-radius:24px; background:rgba(223,242,245,.09); backdrop-filter:blur(12px);
        }
        .performance-chart { top:215px; height:390px; }
        .performance-chart-title { position:absolute; left:28px; top:24px; font-size:17px; font-weight:600; }
        .performance-legend {
          position:absolute; right:28px; top:27px; display:flex; gap:18px; font-size:13px; color:rgba(223,242,245,.65);
        }
        .performance-legend span:first-child::before,
        .performance-legend span:last-child::before {
          content:""; display:inline-block; width:14px; height:3px; margin-right:7px; vertical-align:middle;
        }
        .performance-legend span:first-child::before { background:var(--color-volt); }
        .performance-legend span:last-child::before { background:rgba(223,242,245,.6); }
        .performance-allocation { top:630px; height:222px; }
        .performance-alloc-title { position:absolute; left:28px; top:24px; font-size:17px; font-weight:600; }
        .performance-auto { position:absolute; right:28px; top:26px; display:flex; align-items:center; gap:8px; font-size:13px; color:rgba(223,242,245,.7); }
        .performance-auto i { width:8px; height:8px; border-radius:50%; background:var(--color-volt); animation:performance-blink 1.4s ease-in-out infinite; }
        .performance-allocation-row { position:absolute; left:28px; right:28px; height:36px; display:flex; align-items:center; }
        .performance-allocation-row em { width:162px; font-size:16px; font-style:normal; font-weight:600; }
        .performance-track { width:360px; height:10px; overflow:hidden; border-radius:999px; background:rgba(223,242,245,.12); }
        .performance-allocation-fill { display:block; height:100%; width:0; border-radius:inherit; background:var(--color-volt); }
        .performance-allocation-value { width:64px; text-align:right; font-size:16px; font-weight:600; }
        @media (max-width:640px) { .performance-animation-card { border-radius:24px; } }
      `}</style>
      <div
        ref={cardRef}
        className="performance-animation-card"
        role="img"
        aria-label="Campaign performance dashboard showing revenue, ROAS, cost per acquisition and qualified calls improving."
      >
        <div className="performance-animation-stage">
          <div className="performance-animation-content">
            <div className="performance-dashboard-title">Campaign performance</div>
            <div className="performance-live"><i /> Live</div>
            <div className="performance-kpi" style={{ left: 60 }}>
              <small>ROAS</small><b className="performance-roas">1.0x</b><span className="performance-chip">+380%</span>
            </div>
            <div className="performance-kpi" style={{ left: 310 }}>
              <small>Cost per acquisition</small><b className="performance-cpa">$48</b><span className="performance-chip">−56%</span>
            </div>
            <div className="performance-kpi" style={{ left: 560 }}>
              <small>Qualified calls</small><b className="performance-calls">0</b><span className="performance-chip">+126</span>
            </div>
            <div className="performance-panel performance-chart">
              <div className="performance-chart-title">Revenue vs. ad spend</div>
              <div className="performance-legend"><span>Revenue</span><span>Ad spend</span></div>
              <svg width="730" height="390" viewBox="0 0 730 390" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden="true">
                <defs>
                  <linearGradient id="performance-area-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1fe607" stopOpacity=".38" />
                    <stop offset="1" stopColor="#1fe607" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g stroke="rgba(223,242,245,.08)"><path d="M30 90H700M30 155H700M30 220H700M30 285H700M30 350H700" /></g>
                <g fill="rgba(223,242,245,.55)" fontSize="12" textAnchor="middle"><text x="70" y="376">Week 1</text><text x="260" y="376">Week 2</text><text x="450" y="376">Week 3</text><text x="640" y="376">Week 4</text></g>
                <path className="performance-area" fill="url(#performance-area-gradient)" />
                <path className="performance-spend" fill="none" stroke="rgba(223,242,245,.6)" strokeWidth="2" strokeDasharray="4 6" />
                <path className="performance-revenue" fill="none" stroke="#1fe607" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 8px rgba(31,230,7,.6))" }} />
                <circle className="performance-point-ring" r="14" fill="#1fe607" opacity=".25" />
                <circle className="performance-point" r="7" fill="#1fe607" />
                <g className="performance-tip" opacity="0">
                  <rect x="0" y="0" width="96" height="32" rx="16" fill="#fff" />
                  <text x="48" y="21" textAnchor="middle" fontSize="14" fontWeight="600" fill="#092228">+312%</text>
                </g>
              </svg>
            </div>
            <div className="performance-panel performance-allocation">
              <div className="performance-alloc-title">Budget allocation</div>
              <div className="performance-auto"><i /> Auto-optimizing</div>
              {[
                ["Google Ads", 78],
                ["Meta Ads", 124],
                ["LinkedIn Ads", 170],
              ].map(([name, top]) => (
                <div className="performance-allocation-row" style={{ top }} key={String(name)}>
                  <em>{name}</em>
                  <div className="performance-track"><span className="performance-allocation-fill" /></div>
                  <span className="performance-allocation-value">33%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function AccountProgressAnimation() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const stage = card?.querySelector<HTMLElement>(".abm-animation-stage");
    if (!card || !stage) return;

    const fit = () => { stage.style.transform = `scale(${card.clientWidth / 850})`; };
    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(card);
    fit();

    const flowPaths = Array.from(card.querySelectorAll<SVGPathElement>(".abm-animation-flow path"));
    const pathLengths = flowPaths.map((path) => path.getTotalLength());
    const travelDots = Array.from(card.querySelectorAll<SVGCircleElement>(".abm-travel-dot")).map((el) => ({
      el,
      path: Number(el.dataset.path),
      arrive: Number(el.dataset.arrive),
    }));
    const rows = Array.from(card.querySelectorAll<HTMLElement>(".abm-account-row")).map((el) => ({
      el,
      dots: Array.from(el.querySelectorAll<HTMLElement>(".abm-committee-dot")),
      drop: el.querySelector<HTMLElement>(".abm-account-drop"),
      label: el.querySelector<HTMLElement>(".abm-status-label"),
      count: -1,
      ready: false,
    }));
    const content = card.querySelector<HTMLElement>(".abm-animation-content");
    const node = card.querySelector<SVGCircleElement>(".abm-animation-node");
    const fill = card.querySelector<HTMLElement>(".abm-pipeline-fill");
    const loop = 17.4;
    const travel = 1.3;
    const ease = (value: number) => value * .75 + (.5 - Math.cos(Math.PI * value) / 2) * .25;
    let time = 0;
    let last = 0;
    let animationFrame = 0;
    let intersectionObserver: IntersectionObserver | undefined;

    const render = (t: number) => {
      let flash = 0;
      travelDots.forEach((dot) => {
        const progress = (t - (dot.arrive - travel)) / travel;
        if (progress >= 0 && progress < 1) {
          const point = flowPaths[dot.path].getPointAtLength(pathLengths[dot.path] * ease(progress));
          dot.el.setAttribute("cx", String(point.x));
          dot.el.setAttribute("cy", String(point.y));
          dot.el.setAttribute("opacity", String(Math.min(1, progress / .1)));
        } else {
          dot.el.setAttribute("opacity", "0");
        }
        const sinceArrival = t - dot.arrive;
        if (sinceArrival >= 0 && sinceArrival < .35) flash = Math.max(flash, 1 - sinceArrival / .35);
      });
      node?.setAttribute("opacity", String(flash));

      let pipeline = 0;
      rows.forEach((row, index) => {
        const progress = t - (ABM_REMAINING_START + index * ABM_REMAINING_ROW_GAP);
        const dropProgress = (t - (ABM_ACCOUNT_DROP_START + index * ABM_ACCOUNT_DROP_GAP)) / ABM_ACCOUNT_DROP_DURATION;
        if (row.drop) {
          const visibleProgress = Math.max(0, Math.min(1, dropProgress));
          const dropOpacity = dropProgress < 0 || dropProgress > 1
            ? 0
            : Math.min(1, visibleProgress / .15, (1 - visibleProgress) / .2);
          row.drop.style.opacity = String(dropOpacity);
          row.drop.style.transform = `translate(-50%, calc(-50% - ${(1 - ease(visibleProgress)) * 28}px))`;
        }
        const delivered = dropProgress >= 1;
        const remainingDots = progress < 0
          ? 0
          : Math.min(row.dots.length - 1, Math.floor(progress / ABM_COMMITTEE_STEP) + 1);
        const count = delivered ? 1 + remainingDots : 0;
        if (count !== row.count) {
          row.count = count;
          row.dots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex < count));
        }
        const ready = delivered && progress >= ABM_READY_DELAY;
        if (ready !== row.ready) {
          row.ready = ready;
          row.el.classList.toggle("is-ready", ready);
          if (row.label) row.label.textContent = ready ? "Ready for sales" : "Warming up";
        }
        pipeline += count / row.dots.length / rows.length;
      });
      if (fill) fill.style.width = `${(pipeline * 100).toFixed(2)}%`;

      let opacity = 1;
      if (t >= 16) opacity = Math.max(.12, 1 - (t - 16) / .7);
      else if (t < .5) opacity = .12 + .88 * (t / .5);
      if (content) content.style.opacity = opacity.toFixed(3);
    };

    const tick = (now: number) => {
      time = (time + Math.min(.05, (now - last) / 1000)) % loop;
      last = now;
      render(time);
      animationFrame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!animationFrame) {
        last = performance.now();
        animationFrame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(14.5);
    } else {
      intersectionObserver = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop(), { threshold: .1 });
      intersectionObserver.observe(card);
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        .abm-animation-card {
          position: relative;
          width: 100%;
          max-width: 700px;
          aspect-ratio: 850 / 914;
          overflow: hidden;
          border-radius: 30px;
          background:
            radial-gradient(ellipse at 50% 88%, rgba(31, 230, 7, .14), transparent 58%),
            linear-gradient(180deg, #092228 0%, #0c3640 68%, #123d3b 100%);
          color: #fff;
          font-family: var(--font-sans, "Satoshi", sans-serif);
          letter-spacing: -.01em;
          isolation: isolate;
          box-shadow: 0 30px 90px rgba(9, 34, 40, .2);
        }
        .abm-animation-stage {
          position: absolute;
          top: 0;
          left: 0;
          width: 850px;
          height: 914px;
          transform-origin: 0 0;
        }
        .abm-animation-content { position: absolute; inset: 0; }
        .abm-animation-sources { position: absolute; inset: 0; z-index: 2; }
        .abm-animation-source {
          position: absolute;
          top: 68px;
          display: grid;
          width: 138px;
          height: 50px;
          place-items: center;
          border: 1px solid rgba(223, 242, 245, .2);
          border-radius: 999px;
          background: rgba(12, 54, 64, .88);
          color: #fff;
          font-size: 17px;
          font-weight: 600;
          box-shadow: 0 8px 22px rgba(0, 0, 0, .18);
        }
        .abm-animation-source:nth-child(1) { left: 120px; }
        .abm-animation-source:nth-child(2) { left: 356px; }
        .abm-animation-source:nth-child(3) { left: 592px; }
        .abm-animation-flow { position: absolute; inset: 0; width: 850px; height: 914px; overflow: visible; }
        .abm-animation-flow path {
          fill: none;
          stroke: rgba(223, 242, 245, .34);
          stroke-width: 1.5;
          stroke-dasharray: 6 13;
        }
        .abm-animation-node { fill: var(--color-volt); filter: drop-shadow(0 0 7px rgba(31, 230, 7, .65)); }
        .abm-travel-dot { fill: var(--color-volt); filter: drop-shadow(0 0 7px rgba(31, 230, 7, .65)); }
        .abm-account-panel, .abm-pipeline-panel {
          position: absolute;
          left: 76px;
          width: 698px;
          border: 1px solid rgba(223, 242, 245, .2);
          background: linear-gradient(145deg, rgba(12, 54, 64, .92), rgba(15, 64, 69, .9));
          box-shadow: inset 0 1px rgba(223, 242, 245, .06), 0 18px 46px rgba(0, 0, 0, .18);
          backdrop-filter: blur(12px);
        }
        .abm-account-panel { top: 349px; height: 363px; border-radius: 24px; }
        .abm-pipeline-panel { top: 741px; height: 96px; border-radius: 20px; }
        .abm-account-grid {
          position: absolute;
          right: 36px;
          left: 36px;
          display: grid;
          grid-template-columns: 1fr 150px 165px;
          align-items: center;
          column-gap: 8px;
        }
        .abm-account-heading { top: 30px; color: rgba(223, 242, 245, .72); font-size: 13px; }
        .abm-account-heading strong { color: #fff; font-size: 17px; font-weight: 600; }
        .abm-account-row { height: 90px; border-bottom: 1px solid rgba(223, 242, 245, .12); }
        .abm-account-row:nth-of-type(2) { top: 73px; }
        .abm-account-row:nth-of-type(3) { top: 163px; }
        .abm-account-row:nth-of-type(4) { top: 253px; border-bottom: 0; }
        .abm-account-company { display: flex; align-items: center; gap: 14px; font-size: 17px; font-weight: 600; }
        .abm-account-orb {
          width: 34px;
          height: 34px;
          flex: none;
          border-radius: 50%;
          background: rgba(223, 242, 245, .32);
          transition: background .4s, box-shadow .4s;
        }
        .abm-account-row.is-ready .abm-account-orb { background: #fff; box-shadow: 0 0 16px rgba(255, 255, 255, .16); }
        .abm-committee { position: relative; display: flex; align-items: center; justify-content: center; gap: 11px; }
        .abm-account-drop {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 1;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--color-volt);
          box-shadow: 0 0 14px rgba(31, 230, 7, .65);
          opacity: 0;
          pointer-events: none;
        }
        .abm-committee-dot {
          width: 22px;
          height: 22px;
          flex: none;
          border: 1.5px solid rgba(223, 242, 245, .5);
          border-radius: 50%;
          transition: background .3s, border-color .3s, transform .3s cubic-bezier(.34, 1.56, .64, 1);
        }
        .abm-committee-dot.is-active {
          border-color: #fff;
          background: #fff;
          box-shadow: 0 0 12px rgba(255, 255, 255, .3);
          transform: scale(1.08);
        }
        .abm-account-status {
          justify-self: end;
          min-width: 134px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border-radius: 999px;
          padding: 8px 12px;
          background: rgba(223, 242, 245, .13);
          color: rgba(223, 242, 245, .7);
          font-size: 14px;
          font-weight: 600;
          text-align: center;
          transition: background .4s, color .4s;
        }
        .abm-account-status svg { display: none; width: 14px; height: 14px; }
        .abm-account-row.is-ready .abm-account-status { background: #fff; color: var(--color-ink); }
        .abm-account-row.is-ready .abm-account-status svg { display: block; }
        .abm-pipeline-title { padding: 20px 36px 0; font-size: 17px; font-weight: 600; }
        .abm-pipeline-track {
          height: 8px;
          margin: 15px 36px 0;
          overflow: hidden;
          border-radius: 999px;
          background: rgba(223, 242, 245, .22);
        }
        .abm-pipeline-fill {
          width: 0;
          height: 100%;
          border-radius: inherit;
          background: var(--color-volt);
          box-shadow: 0 0 12px rgba(31, 230, 7, .35);
          transition: width .25s linear;
        }
        @media (max-width: 640px) { .abm-animation-card { border-radius: 24px; } }
      `}</style>
      <div
        ref={cardRef}
        className="abm-animation-card"
        role="img"
        aria-label="LinkedIn, Search and Display reach target companies. Each buying committee progresses from warming up to sales-ready as the named-account pipeline grows."
      >
        <div className="abm-animation-stage">
          <div className="abm-animation-content">
            <svg className="abm-animation-flow" viewBox="0 0 850 914" aria-hidden="true">
              <path d="M189 118 C189 270 425 215 425 349" />
              <path d="M425 118 L425 349" />
              <path d="M661 118 C661 270 425 215 425 349" />
              <circle className="abm-animation-node" cx="425" cy="349" r="6" opacity="0" />
              {ABM_LEADS.map(({ path, arrive }) => (
                <circle
                  className="abm-travel-dot"
                  data-path={path}
                  data-arrive={arrive}
                  key={path}
                  r="6"
                  opacity="0"
                />
              ))}
            </svg>
            <div className="abm-animation-sources" aria-hidden="true">
              <span className="abm-animation-source">LinkedIn</span>
              <span className="abm-animation-source">Search</span>
              <span className="abm-animation-source">Display</span>
            </div>
            <div className="abm-account-panel" aria-hidden="true">
              <div className="abm-account-grid abm-account-heading">
                <strong>Target accounts</strong>
                <span>Buying committee</span>
                <span />
              </div>
              {["Company A", "Company B", "Company C"].map((name) => (
                <div className="abm-account-grid abm-account-row" key={name}>
                  <div className="abm-account-company">
                    <span className="abm-account-orb" />
                    <span>{name}</span>
                  </div>
                  <div className="abm-committee">
                    {Array.from({ length: 4 }, (_, index) => <span className="abm-committee-dot" key={index} />)}
                    <span className="abm-account-drop" />
                  </div>
                  <span className="abm-account-status">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span className="abm-status-label">Warming up</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="abm-pipeline-panel" aria-hidden="true">
              <div className="abm-pipeline-title">Pipeline from named accounts</div>
              <div className="abm-pipeline-track"><div className="abm-pipeline-fill" /></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function ServiceDetail({ service }: { service: Service }) {
  const cat = categoryByKey(service.category);
  const Icon = SERVICE_ICONS[service.slug];
  const deliverablesHeading = service.pageContent?.deliverablesHeading ?? "What we deliver";
  const isSplitOverviewService = [
    "ui-ux-design",
    "ecommerce-store",
    "content-creation",
    "graphic-design-branding",
    "social-media-design",
    "brochures",
    "logo-design",
    "video-editing",
    "advertising-creatives",
    "lead-generation",
    "account-based-marketing",
    "paid-advertising",
    "administrative-support",
    "customer-support",
    "business-operations-support",
  ].includes(service.slug);
  const [activeLeadChannel, setActiveLeadChannel] = useState(0);
  const [leadChannelAutoRotate, setLeadChannelAutoRotate] = useState(true);
  const leadChannelTimeoutRef = useRef<number | null>(null);
  const selectLeadChannel = (index: number) => {
    if (leadChannelTimeoutRef.current !== null) {
      window.clearTimeout(leadChannelTimeoutRef.current);
      leadChannelTimeoutRef.current = null;
    }
    setActiveLeadChannel(index);
    setLeadChannelAutoRotate(false);
  };
  useSeo(`${service.name} Services`, `${service.tagline} ${service.description}`);

  const industries = INDUSTRIES.filter((i) => i.services.includes(service.slug));
  const fit = industries.length ? industries : INDUSTRIES.slice(0, 4);
  const related = servicesIn(service.category).filter((s) => s.slug !== service.slug);
  const idx = SERVICES.findIndex((s) => s.slug === service.slug);
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const isLeadGeneration = service.slug === "lead-generation";
  const isPaidMediaTrustBrandPage = ["lead-generation", "account-based-marketing", "paid-advertising"].includes(service.slug);
  const isAiAgents = service.slug === "ai-agents";
  const isIndustrySpecificAI = service.slug === "industry-specific-ai";
  const isSeoContentService = ["organic-content-strategies", "campaign-localization"].includes(service.slug);
  const showChannelSetup = isLeadGeneration || ["account-based-marketing", "paid-advertising"].includes(service.slug);
  const isPaidMediaDetail = ["lead-generation", "account-based-marketing", "paid-advertising"].includes(service.slug);
  const hasResultsPath = [
    "content-creation",
    "administrative-support",
    "customer-support",
    "business-operations-support",
  ].includes(service.slug);
  const timeline = isPaidMediaServiceSlug(service.slug) ? PAID_MEDIA_TIMELINES[service.slug] : null;

  useEffect(() => {
    if (!showChannelSetup || !leadChannelAutoRotate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeout = window.setTimeout(() => {
      leadChannelTimeoutRef.current = null;
      setActiveLeadChannel((current) => (current + 1) % LEAD_CHANNELS.length);
    }, LEAD_CHANNEL_ROTATION_MS);
    leadChannelTimeoutRef.current = timeout;

    return () => {
      window.clearTimeout(timeout);
      if (leadChannelTimeoutRef.current === timeout) leadChannelTimeoutRef.current = null;
    };
  }, [activeLeadChannel, leadChannelAutoRotate, showChannelSetup]);

  const serviceFit = isLeadGeneration
    ? {
        title: "Is lead generation right for you?",
        items: [
          {
            title: "You need a consistent flow of leads",
            text: "Keep your sales pipeline active with a steady stream of potential customers who match your target audience.",
          },
          {
            title: "You want to reach more potential customers",
            text: "Get your products or services in front of the right people and turn their interest into valuable business opportunities.",
          },
          {
            title: "You're struggling with unqualified leads",
            text: "Stop wasting time on poor-fit prospects. Focus on targeted, researched and qualified leads that match your ideal customer profile.",
          },
          {
            title: "You're ready to expand into new markets",
            text: "Reach new industries, locations and decision-makers with scalable lead generation strategies that support your business growth.",
          },
        ],
      }
    : service.slug === "account-based-marketing"
      ? {
          title: "Is account-based marketing right for you?",
          items: [
            { title: "You target high-value accounts", text: "Focus time and budget on the companies with the greatest growth potential." },
            { title: "Your sales cycle has many stakeholders", text: "Coordinate relevant messages for the people involved in each buying decision." },
            { title: "Sales and marketing need alignment", text: "Give both teams a shared account list, clear signals and a connected plan." },
            { title: "A few wins can move the needle", text: "Prioritize the accounts that can make a meaningful difference to revenue." },
          ],
        }
      : {
          title: "Is performance marketing right for you?",
          items: [
            { title: "You need measurable growth", text: "Tie campaign investment to meaningful leads, sales and revenue outcomes." },
            { title: "You want better channel efficiency", text: "Focus budget on the audiences and platforms producing the strongest results." },
            { title: "You are ready to test and optimize", text: "Improve creative, targeting and landing pages using real performance data." },
            { title: "You need a scalable acquisition plan", text: "Build a channel mix that can grow while keeping performance accountable." },
          ],
        };

  return (
    <div className={isLeadGeneration ? "lead-generation-page" : undefined}>
      {isPaidMediaDetail ? (
        <section className={`paid-media-detail-hero paid-media-detail-hero--${service.slug} grain relative isolate min-h-[680px] overflow-hidden bg-deep pb-16 pt-28 text-white sm:min-h-[720px] sm:pb-20 sm:pt-32 lg:min-h-[760px] lg:pb-0 lg:pt-32`}>
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <span className="paid-media-geometry paid-media-geometry--one" aria-hidden="true" />
          <span className="paid-media-geometry paid-media-geometry--two" aria-hidden="true" />
          <span className="paid-media-geometry paid-media-geometry--three" aria-hidden="true" />
          <span className="paid-media-geometry paid-media-geometry--four" aria-hidden="true" />
          <span className="paid-media-geometry paid-media-geometry--five" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-[42%] lg:inset-y-0 lg:left-[48%] lg:right-0 lg:h-full" data-img-reveal="up">
            <img
              src={service.image}
              alt={`${service.name} specialist planning a campaign`}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[60%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent lg:hidden" aria-hidden="true" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-deep/85 via-deep/15 to-transparent lg:block" aria-hidden="true" />
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 left-[43%] hidden w-[12%] bg-deep lg:block"
            style={{ clipPath: "polygon(0 0, 38% 0, 100% 100%, 62% 100%)" }}
            aria-hidden="true"
          />
          <div className="relative mx-auto grid min-h-[580px] max-w-[1440px] items-center px-5 sm:px-8 lg:min-h-[760px] lg:grid-cols-[1fr_0.85fr] lg:px-10">
            <div className="relative z-10 max-w-2xl pb-[44%] pt-4 sm:pb-[40%] lg:pb-0 lg:pt-0">
              <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-aqua/70 sm:mb-8" data-hero-fade data-delay="0.2">
                <Link to="/" className="ulink inline-flex items-center gap-2 hover:text-white">
                  <span className="h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
                  Home
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-white">{service.name}</span>
              </nav>
              <h1 className="max-w-[690px] text-[2.8rem] leading-[1.02] sm:text-[4rem] lg:text-[4.6rem] xl:text-[5.1rem]" data-hero>
                <SplitText text={`Hire ${service.name === "Account Based Marketing" ? "an" : "a"} ${service.name}\nPowerhouse`} />
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-aqua/80 sm:text-lg lg:text-xl" data-hero-fade data-delay="0.35">
                {service.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3" data-hero-fade data-delay="0.5">
                <Button to="/contact" variant="volt">Free Strategy Call</Button>
                <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <PageHero
          eyebrow={cat.key === "creative" || cat.key === "graphic" || isSeoContentService || hasResultsPath ? "" : cat.name}
          title={isAiAgents || isIndustrySpecificAI ? service.tagline : service.name}
          text={isAiAgents || isIndustrySpecificAI ? service.description : service.tagline}
          crumbs={[{ label: "Home", to: "/" }, { label: service.name }]}
          image={["ai-marketing", "marketing-automation", "ai-agents", "industry-specific-ai"].includes(service.slug) ? undefined : service.image}
          visual={
            service.slug === "ai-marketing"
              ? <AIMarketingHeroAnimation />
              : service.slug === "marketing-automation"
                ? <AIAutomationHeroAnimation />
                : isAiAgents
                  ? <AIAgentsHeroAnimation />
                  : isIndustrySpecificAI
                    ? <IndustrySpecificAIHeroAnimation examples={service.pageContent?.industryExamples ?? []} />
                    : undefined
          }
        >
          <div className="flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Get a Proposal</Button>
            <Button to={cat.key === "support" ? "/" : `/services/${categoryPageSlug(cat.key)}`} variant="ghost">
              {cat.key === "support" ? "All services" : `More ${cat.short} Services`}
            </Button>
          </div>
        </PageHero>
      )}

      {isPaidMediaDetail && (
        <PaidMediaTrustSection
          logoDisplay={isPaidMediaTrustBrandPage ? "image-marquee" : "names-marquee"}
          trustCopy={isPaidMediaTrustBrandPage ? "zervv" : "mediacharge"}
        />
      )}

      {/* Overview */}
      {cat.key === "creative" || cat.key === "graphic" || isSplitOverviewService ? (
        isSplitOverviewService ? (
          <section className="bg-white py-20 text-left text-ink sm:py-24 lg:py-28">
            <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-16 lg:px-10">
              <div>
                <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink">Overview</h2>
                <p className="mt-4 max-w-4xl text-lg leading-relaxed text-ink" data-scrub-text>
                  <SplitText mode="plain" text={service.description} />
                </p>
                <div className="mt-12 flex items-center gap-4" data-fade>
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-deep text-volt">
                    <Icon size={28} />
                  </span>
                  <p className="max-w-xs text-deep/70">Delivered by a dedicated specialist, fully managed by ZERVV.</p>
                </div>
              </div>
              <div className="rounded-[30px] bg-mint p-7 sm:p-10" data-fade>
                <h2 className="font-display text-4xl leading-tight tracking-[-0.03em] text-ink">{deliverablesHeading}</h2>
                <ul className="mt-7 space-y-1" data-stagger>
                  {service.pageContent?.deliverables
                    ? service.pageContent.deliverables.map((item, index) => (
                        <li key={item.title} className="flex items-start gap-4 border-b border-ink/10 py-4 last:border-0">
                          <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                            <Check size={15} strokeWidth={2.6} />
                          </span>
                          <span className="flex-1 text-ink">
                            <strong className="block text-xl leading-tight">{item.title}</strong>
                            <span className="mt-1 block text-xs leading-relaxed">{item.description}</span>
                          </span>
                          <span className="font-label text-[0.6rem] text-deep/40">0{index + 1}</span>
                        </li>
                      ))
                    : service.deliverables.map((item, index) => (
                        <li key={item} className="flex items-center gap-4 border-b border-ink/10 py-4 last:border-0">
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                            <Check size={15} strokeWidth={2.6} />
                          </span>
                          <span className="flex-1 text-ink">{item}</span>
                          <span className="font-label text-[0.6rem] text-deep/40">0{index + 1}</span>
                        </li>
                      ))}
                </ul>
              </div>
            </div>
          </section>
        ) : (
        <>
          <section className="bg-white py-20 text-left text-ink sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <p className="max-w-5xl font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink" data-scrub-text>
                <SplitText mode="plain" text={service.description} />
              </p>
              <div className="mt-12 flex items-center gap-4" data-fade>
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-deep text-volt">
                  <Icon size={28} />
                </span>
                <p className="max-w-xs text-deep/70">Delivered by a dedicated specialist, fully managed by ZERVV.</p>
              </div>
            </div>
          </section>

          <section className="bg-mint py-20 text-left text-ink sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                {deliverablesHeading}
              </h2>
              <ul className="mt-6 grid gap-x-10 md:grid-cols-2" data-stagger>
                {service.pageContent?.deliverables
                  ? service.pageContent.deliverables.map((item, i) => (
                      <li key={item.title} className="flex items-start gap-4 border-b border-ink/10 py-5">
                        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                          <Check size={15} strokeWidth={2.6} />
                        </span>
                        <span className="flex-1 text-ink">
                          <strong className="font-semibold">{item.title}:</strong> {item.description}
                        </span>
                        <span className="font-label text-[0.6rem] text-deep/40">0{i + 1}</span>
                      </li>
                    ))
                  : service.deliverables.map((d, i) => (
                      <li key={d} className="flex items-center gap-4 border-b border-ink/10 py-5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                          <Check size={15} strokeWidth={2.6} />
                        </span>
                        <span className="text-lg text-ink">{d}</span>
                        <span className="ml-auto font-label text-[0.6rem] text-deep/40">0{i + 1}</span>
                      </li>
                    ))}
              </ul>
            </div>
          </section>
        </>
        )
      ) : isIndustrySpecificAI ? null : isAiAgents ? (
        <>
          <section className="bg-white py-20 text-ink sm:py-24 lg:py-28" aria-labelledby="ai-agents-why-heading">
            <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
              <Eyebrow>{service.name}</Eyebrow>
              <h2 id="ai-agents-why-heading" className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
                Why it matters
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/75">{service.pageContent?.whyItMatters}</p>
            </div>
          </section>
          <section className="bg-mint py-20 text-ink sm:py-24 lg:py-28" aria-labelledby="ai-agents-deliverables-heading">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <Eyebrow>{service.name}</Eyebrow>
              <h2 id="ai-agents-deliverables-heading" className="mt-4 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                {service.pageContent?.deliverablesHeading ?? "What we deliver"}
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2" data-stagger="0.12">
                {service.pageContent?.deliverables?.map((item) => (
                  <article key={item.title} className="rounded-[24px] border border-ink/10 bg-white p-6 sm:p-8">
                    <h3 className="font-display text-xl text-ink">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-deep/75">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="bg-white py-20 text-left text-ink sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink" data-scrub-text>
                <SplitText mode="plain" text={service.description} />
              </p>
              <div className="mt-12 flex items-center gap-4" data-fade>
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-deep text-volt">
                  <Icon size={28} />
                </span>
                <p className="max-w-xs text-deep/70">Delivered by a dedicated specialist, fully managed by ZERVV.</p>
              </div>
            </div>
          </section>
          <section className="bg-mint py-20 text-left text-ink sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                {deliverablesHeading}
              </h2>
              <ul className="mt-6 grid gap-x-10 md:grid-cols-2" data-stagger>
                {service.pageContent?.deliverables
                  ? service.pageContent.deliverables.map((item, i) => (
                      <li key={item.title} className="flex items-start gap-4 border-b border-ink/10 py-4 last:border-0">
                        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                          <Check size={15} strokeWidth={2.6} />
                        </span>
                        <span className="flex-1 text-ink">
                          <strong className="font-semibold">{item.title}:</strong> {item.description}
                        </span>
                        <span className="font-label text-[0.6rem] text-deep/40">0{i + 1}</span>
                      </li>
                    ))
                  : service.deliverables.map((d, i) => (
                      <li key={d} className="flex items-center gap-4 border-b border-ink/10 py-4 last:border-0">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                          <Check size={15} strokeWidth={2.6} />
                        </span>
                        <span className="text-lg text-ink">{d}</span>
                        <span className="ml-auto font-label text-[0.6rem] text-deep/40">0{i + 1}</span>
                      </li>
                    ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {cat.key === "creative" && (
        <section className="bg-white pb-16 text-ink sm:pb-20" aria-labelledby="website-strategy-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="border-t border-ink/10 pt-10 sm:pt-12">
              <h2 id="website-strategy-heading" className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                {service.slug === "ecommerce-store" ? "Turn Browsers into Buyers" : "Why your website matters"}
              </h2>
              <p className="mt-5 max-w-4xl text-[20px] leading-relaxed text-deep/75">
                Your website is often the first conversation a customer has with your brand and they decide within seconds whether to stay. A slow, outdated or confusing site quietly loses leads every day, even when your ads and social media are working. A well-built website does the opposite: it builds trust, answers questions and guides visitors to take action.
              </p>
            </div>
          </div>
        </section>
      )}

      {service.slug === "ecommerce-store" && (
        <section className="border-t border-ink/10 bg-white py-16 text-ink sm:py-20" aria-labelledby="created-stores-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 id="created-stores-heading" className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              Stores that we have created
            </h2>
            <div className="mt-10 grid items-center gap-6 sm:grid-cols-2">
              <a
                href="https://ninayuun.ch/collections/all-products"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ninayuun"
                className="grid min-h-40 place-items-center rounded-[24px] border-2 border-volt/80 bg-white px-10 py-8 shadow-[0_16px_40px_-28px_rgba(31,230,7,0.45)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-volt hover:shadow-[0_20px_44px_-24px_rgba(31,230,7,0.55)]"
              >
                <img src={ninayuunLogo} alt="Ninayuun" className="max-h-20 w-full max-w-[280px] object-contain" />
              </a>
              <a
                href="https://www.hivefoodsgroup.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Hive Foods Group"
                className="grid min-h-40 place-items-center rounded-[24px] border-2 border-volt/80 bg-white px-8 py-6 shadow-[0_16px_40px_-28px_rgba(31,230,7,0.45)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-volt hover:shadow-[0_20px_44px_-24px_rgba(31,230,7,0.55)]"
              >
                <img src={hiveFoodsGroupLogo} alt="Hive Foods Group" className="max-h-28 w-full max-w-[320px] rounded-xl object-contain" />
              </a>
            </div>
          </div>
        </section>
      )}

      {!isAiAgents && service.pageContent?.whyItMatters && (
        <section className={cat.key === "graphic" ? "border-t border-ink/10 bg-white py-20 sm:py-24" : "bg-mint py-16 sm:py-20"} aria-labelledby={`${service.slug}-why-heading`}>
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            {!isSeoContentService && cat.key !== "graphic" && !["ecommerce-store", "ui-ux-design"].includes(service.slug) && !hasResultsPath && <Eyebrow>{service.name}</Eyebrow>}
            <h2 id={`${service.slug}-why-heading`} className={`${cat.key === "graphic" ? "" : "mt-4 "}font-display text-3xl leading-tight text-ink sm:text-4xl`}>
              Why it matters
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/75">{service.pageContent.whyItMatters}</p>
          </div>
        </section>
      )}

      {service.slug === "video-editing" && (
        <section className="bg-white py-16 text-ink sm:py-20" aria-labelledby="video-editing-clients-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 id="video-editing-clients-heading" className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              Clients we have worked with
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Dividend Maxer", src: "/client-videos/dividend-maxer.mp4" },
                { title: "Harry (right move) - Clapham Estate", src: "/client-videos/harry-right-move-clapham-estate.mp4" },
                { title: "Malik E Trading - MMU", src: "/client-videos/malik-e-trading-mmu.mp4" },
              ].map((video) => (
                <article key={video.src} className="group overflow-hidden rounded-[30px] border border-ink/10 bg-mint shadow-[0_24px_60px_-38px_rgba(9,34,40,0.55)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_-36px_rgba(9,34,40,0.65)]">
                  <video
                    src={video.src}
                    controls
                    controlsList="nodownload noplaybackrate"
                    disablePictureInPicture
                    preload="metadata"
                    playsInline
                    onContextMenu={(event) => event.preventDefault()}
                    className="aspect-video w-full bg-ink object-contain"
                  />
                  <div className="border-t border-ink/10 px-5 py-5">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-deep/45">Client video</p>
                    <h3 className="mt-2 font-display text-xl leading-tight text-ink">{video.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.pageContent?.industryExamples && !isIndustrySpecificAI && (
        <section className="bg-white py-16 sm:py-20" aria-labelledby={`${service.slug}-examples-heading`}>
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <h2 id={`${service.slug}-examples-heading`} className="text-3xl leading-tight text-ink sm:text-4xl">
              Examples by industry
            </h2>
            <div className="mt-6 overflow-x-auto rounded-lg border border-ink/25">
              <table className="w-full min-w-[650px] border-collapse text-left">
                <thead className="bg-white">
                  <tr className="border-b border-ink/25">
                    <th scope="col" className="border-r border-ink/25 px-4 py-3 text-base font-semibold text-ink">Industry</th>
                    <th scope="col" className="px-4 py-3 text-base font-semibold text-ink">What AI can do</th>
                  </tr>
                </thead>
                <tbody>
                  {service.pageContent.industryExamples.map((example) => (
                    <tr key={example.industry} className="border-b border-ink/25 last:border-0">
                      <th scope="row" className="border-r border-ink/25 px-4 py-3 align-top font-medium text-ink">{example.industry}</th>
                      <td className="px-4 py-3 leading-relaxed text-deep/75">{example.solution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {service.pageContent?.howWeDeliver && (
        <section className="bg-white pb-16 sm:pb-20" aria-labelledby={`${service.slug}-delivery-heading`}>
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <h2 id={`${service.slug}-delivery-heading`} className="text-2xl font-semibold leading-tight text-ink sm:text-3xl">
              How we deliver it
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-deep/75 sm:text-lg">
              {service.pageContent.howWeDeliver}
            </p>
          </div>
        </section>
      )}

      {service.pageContent?.howWeMeasure && (
        <section
          className={isSeoContentService ? "bg-mint py-16 text-ink sm:py-20" : "bg-deep py-16 text-white sm:py-20"}
          aria-labelledby={`${service.slug}-measurement-heading`}
        >
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            {!isSeoContentService && <Eyebrow light>{service.pageContent.measurementHeading ?? "How we measure success"}</Eyebrow>}
            <h2
              id={`${service.slug}-measurement-heading`}
              className={`${isSeoContentService ? "" : "mt-4 "}font-display text-3xl leading-tight sm:text-4xl`}
            >
              {service.pageContent.measurementHeading ?? "How we measure success"}
            </h2>
            <p className={`mt-5 max-w-3xl text-lg leading-relaxed ${isSeoContentService ? "text-deep/75" : "text-aqua/75"}`}>
              {service.pageContent.howWeMeasure}
            </p>
          </div>
        </section>
      )}

      {service.pageContent?.process && !hasResultsPath && (
        <section className="bg-white py-16 sm:py-20" aria-labelledby={`${service.slug}-process-heading`}>
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            {cat.key !== "graphic" && <Eyebrow>Our process</Eyebrow>}
            <h2 id={`${service.slug}-process-heading`} className={`${cat.key === "graphic" ? "" : "mt-4 "}font-display text-3xl leading-tight text-ink sm:text-4xl`}>
              {service.category === "automation" ? "From opportunity to working solution." : "From first ideas to final files."}
            </h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.pageContent.process.map((step, index) => (
                <li key={step.title} className="rounded-[24px] bg-mint p-6">
                  <span className="font-label text-xs text-deep/50">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 font-display text-2xl text-ink">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-deep/75">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {service.slug === "ui-ux-design" && (
        <section className="bg-mint py-16 sm:py-20" aria-labelledby="ui-ux-showcase-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mb-10 text-left">
              <div data-fade>
                <h2 id="ui-ux-showcase-heading" className="text-3xl sm:text-4xl">
                  Designed for every screen.
                </h2>
              </div>
              <p className="mt-4 max-w-3xl text-left text-deep/70" data-fade>
                Responsive digital experiences shaped around the people who use them.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
              {UI_UX_PROJECTS.map((project) => (
                <figure key={project.client} className="group rounded-[24px] bg-white p-3 shadow-sm transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none">
                  <div className="aspect-[4/3] overflow-hidden rounded-[16px] bg-deep" data-img-reveal="up">
                    <img
                      src={project.image}
                      alt={`${project.client} responsive website design for desktop and mobile`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </div>
                  <figcaption className="px-2 pb-2 pt-4">
                    <h3 className="text-lg text-ink">{project.client}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-deep/65">{project.summary}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.slug === "logo-design" && (
        <section className="bg-[#F3F4F5] py-16 sm:py-20" aria-labelledby="logo-design-showcase-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mb-10">
              <Eyebrow>Logo design portfolio</Eyebrow>
              <h2 id="logo-design-showcase-heading" className="mt-4 text-3xl sm:text-4xl">
                Marks built to <span className="accent-mark">stand apart.</span>
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
              {LOGO_DESIGN_PROJECTS.map((project) => (
                <figure key={project.client} className="group rounded-[24px] border border-ink/10 bg-white p-3 shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
                  <div className="aspect-[4/3] overflow-hidden rounded-[16px]" style={{ backgroundColor: project.canvasColor }}>
                    <img
                      src={project.image}
                      alt={`${project.client} logo design`}
                      loading="lazy"
                      style={{ mixBlendMode: project.blendMode ?? "normal" }}
                      className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <figcaption className="border-t border-ink/15 px-2 pb-2 pt-4">
                    <h3 className="text-lg text-ink">{project.client}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-deep/65">{project.summary}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.slug === "graphic-design-branding" && (
        <section className="bg-mint py-16 sm:py-20" aria-labelledby="graphic-design-showcase-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mb-10">
              <h2 id="graphic-design-showcase-heading" className="mt-4 text-3xl sm:text-4xl">
                Graphic design <span className="accent-mark">showcase.</span>
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GRAPHIC_DESIGN_PROJECTS.filter((project) => project.client !== "Fit Foodie").map((project) => (
                <figure key={project.client} className="group rounded-[24px] bg-white p-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-deep">
                    <img
                      src={project.image}
                      alt={`${project.client} ${project.industry} design`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-0"
                    />
                    <img
                      src={project.hoverImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-100"
                    />
                  </div>
                  <figcaption className="px-2 pb-2 pt-4">
                    <h3 className="mt-1 text-lg text-ink">{project.client}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-deep/65">{project.summary}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.slug === "brochures" && (
        <section className="bg-mint py-16 sm:py-20" aria-labelledby="brochure-showcase-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="mb-10">
              <Eyebrow>Selected brochure work</Eyebrow>
              <h2 id="brochure-showcase-heading" className="mt-4 text-3xl sm:text-4xl">
                Brochure and flyer <span className="accent-mark">showcase.</span>
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BROCHURE_PROJECTS.map((project) => (
                <figure key={project.client} className="group rounded-[24px] bg-white p-3 shadow-sm transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none">
                  <div className="aspect-[2/3] overflow-hidden rounded-[16px] bg-deep/5">
                    <img
                      src={project.image}
                      alt={`${project.client} ${project.industry.toLowerCase()} design`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <figcaption className="px-2 pb-2 pt-4">
                    <p className="eyebrow text-[0.55rem] text-deep/50">{project.industry}</p>
                    <h3 className="mt-1 text-lg text-ink">{project.client}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-deep/65">{project.summary}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.slug === "social-media-design" && (
        <section className="bg-mint py-16 sm:py-20" aria-labelledby="social-media-showcase-heading">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger="0.12">
              {SOCIAL_MEDIA_CASES.map((project) => (
                <figure
                  key={project.slug}
                  className="group rounded-[24px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 motion-reduce:transition-none"
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-deep shadow-[0_18px_45px_-30px_rgba(9,39,44,0.55)] transition-[box-shadow,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_28px_55px_-28px_rgba(9,39,44,0.7)]"
                    data-img-reveal="up"
                  >
                    <img
                      src={project.hoverImage}
                      alt={`${project.client} social media profile and post designs`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055] motion-reduce:transition-none"
                    />
                    <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  </div>
                  <figcaption className="px-1 pt-4 transition-transform duration-500 group-hover:translate-x-1">
                    <h3 className="mt-1 text-lg text-ink">{project.client}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-deep/65">{project.summary}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {isPaidMediaDetail && (
        <section className="bg-white py-20 text-ink sm:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10">
            <div>
              <h2 className="max-w-2xl font-display text-[clamp(2.25rem,4vw,4rem)] font-light leading-[1.08] tracking-[-0.04em]">
                {isLeadGeneration
                  ? "Leads are easy. Qualified leads, every month, are the business."
                  : service.slug === "account-based-marketing"
                    ? "Focus your marketing on the accounts most likely to grow your business."
                    : "Turn paid campaigns into measurable growth and qualified sales calls."}
              </h2>
              <p className="mt-7 max-w-2xl font-sans text-base leading-[1.7] text-deep/75 sm:text-lg">
                {isLeadGeneration
                  ? "Anyone can fill a form. We build the engine that fills your calendar: capture across search, social and AI, qualify with AI the second a lead arrives, convert with pages built for the click and hand sales only what they want to call."
                  : service.description}
              </p>
            </div>
            {service.slug === "paid-advertising"
              ? <PerformanceMarketingAnimation />
              : service.slug === "account-based-marketing"
                ? <AccountProgressAnimation />
                : <LeadQualificationFunnel />}
          </div>
        </section>
      )}

      {showChannelSetup && (
        <section className="bg-mint py-16 text-ink sm:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 className="text-[clamp(2.35rem,3.1vw,3.75rem)] leading-[1.04] tracking-[-0.035em]">
              {serviceFit.title}
            </h2>
            <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-12" data-stagger>
              {serviceFit.items.map((item) => (
                <article key={item.title} className="py-2">
                  <CheckCheck
                    size={30}
                    strokeWidth={1.7}
                    className="text-ink"
                    aria-hidden="true"
                  />
                  <h3 className="mt-8 max-w-md text-[clamp(1.35rem,1.45vw,1.75rem)] leading-[1.2] tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-[clamp(1rem,1.08vw,1.25rem)] leading-[1.5] tracking-[-0.01em]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {timeline ? (
        <section className="overflow-hidden bg-white py-20 text-ink sm:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 className="mt-5 text-[2rem] leading-[1.1] sm:text-5xl" data-split>
              <SplitText text="Your first 90 days with us" />
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-deep/70 sm:text-lg">{timeline.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark">Free Strategy Call</Button>
              <Button to="/about?s=about-inquiry" variant="outline-dark">Get in touch</Button>
            </div>

            <div className="mt-14 grid items-center gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4" data-stagger>
              {timeline.phases.map((phase, index) => (
                <article
                  key={phase.period}
                  className={`group relative mx-auto flex aspect-square w-full max-w-[330px] flex-col items-center justify-center rounded-full border-2 border-deep/35 bg-white px-7 text-center transition-colors duration-500 hover:border-volt lg:max-w-none lg:px-8 ${index === 0 ? "hover:bg-volt/35" : index === 1 ? "hover:bg-volt/55" : index === 2 ? "hover:bg-volt/75" : "hover:bg-volt"}`}
                >
                  <p className="text-sm text-deep/60 transition-colors group-hover:text-ink/70">{phase.period}</p>
                  <h3 className="mt-16 text-xl font-medium text-ink sm:text-2xl">{phase.title}</h3>
                  <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-deep/70 transition-colors group-hover:text-ink/80 sm:text-base">{phase.description}</p>
                </article>
              ))}
            </div>
            {timeline.timeCommitment && (
              <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-deep/65 sm:text-base">
                {timeline.timeCommitment}
              </p>
            )}
          </div>
        </section>
      ) : service.slug === "ui-ux-design" || cat.key === "graphic" || hasResultsPath ? null : <ServiceProcessSection />}

      {showChannelSetup && (
        <section className="bg-white pb-24 pt-4 text-ink sm:pb-32 sm:pt-8">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 className="text-[clamp(2.25rem,3.7vw,4.25rem)] leading-[1.08] tracking-[-0.035em]">
              The platforms behind the demand
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark">Free Strategy Call</Button>
              <Button to="/about?s=about-inquiry" variant="outline-dark">Get in touch</Button>
            </div>

            <div className="lead-channel-panel mt-12 grid min-h-[560px] overflow-hidden rounded-[24px] bg-ink text-white lg:mt-14 lg:grid-cols-[0.34fr_0.66fr]">
              <aside
                className="border-b border-white/10 px-6 py-10 sm:px-10 lg:border-b-0 lg:border-r lg:px-12"
              >
                <p className="text-sm font-medium uppercase tracking-[0.08em] text-white">Channels</p>
                <div className="mt-8 grid gap-3">
                  {LEAD_CHANNELS.map((channel, index) => (
                    <button
                      key={channel.name}
                      type="button"
                      onClick={() => selectLeadChannel(index)}
                      data-animating={activeLeadChannel === index}
                      data-paused={!leadChannelAutoRotate}
                      className={`lead-channel-option relative isolate overflow-hidden rounded-full border px-5 py-4 font-sans text-base font-medium leading-tight tracking-[-0.015em] transition-all duration-500 sm:text-lg ${
                        activeLeadChannel === index
                          ? "border-white/35 bg-white/10 text-white shadow-[inset_0_0_24px_rgba(31,230,7,0.08)]"
                          : "border-white/10 text-white/55 hover:border-white/25 hover:text-white"
                      }`}
                      aria-pressed={activeLeadChannel === index}
                    >
                      <span className="relative z-[1]">{channel.name}</span>
                    </button>
                  ))}
                </div>
              </aside>

              <div className="relative overflow-hidden px-7 py-12 sm:px-12 sm:py-14 lg:px-16">
                <div
                  className="absolute left-0 top-0 h-full w-full opacity-80"
                  style={{
                    background:
                      "radial-gradient(circle at 76% 72%, rgba(31,230,7,0.16), transparent 24%), radial-gradient(circle at 68% 68%, rgba(31,230,7,0.10), transparent 42%)",
                  }}
                />
                <div className="relative z-10 max-w-2xl pb-56 sm:pb-60">
                  <h3 className="max-w-xl text-[clamp(2.5rem,4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                    {LEAD_CHANNELS[activeLeadChannel].title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[clamp(1.15rem,2vw,1.8rem)] leading-[1.4] tracking-[-0.02em] text-white/55">
                    {LEAD_CHANNELS[activeLeadChannel].subtitle}
                  </p>
                  <Button
                    to={`/platforms/${platformSlug(LEAD_CHANNELS[activeLeadChannel].name)}`}
                    variant="volt"
                    className="lead-channel-cta mt-7"
                  >
                    Learn more
                  </Button>
                </div>

                <div className="absolute bottom-0 right-0 h-[42%] w-[72%]" aria-hidden="true">
                  <div className="absolute bottom-0 right-[8%] h-[58%] w-[29%] rounded-t-[18px] border border-volt/60 bg-[#123f35] shadow-[0_0_24px_rgba(31,230,7,0.28)]">
                    <div className="absolute inset-x-0 top-0 h-4 border-b border-volt/80 bg-[#163d24] shadow-[0_0_16px_rgba(31,230,7,0.45)]" />
                    {activeLeadChannel === 0 && (
                      <div className="absolute left-1/2 top-[26%] h-16 w-16 -translate-x-1/2 rounded-full border-[10px] border-volt/90 shadow-[0_0_18px_rgba(31,230,7,0.8)] after:absolute after:-bottom-4 after:-right-5 after:h-[10px] after:w-9 after:rotate-45 after:rounded-full after:bg-volt" />
                    )}
                    {activeLeadChannel === 1 && (
                      <div className="absolute left-1/2 top-[28%] -translate-x-1/2 text-[5rem] font-bold leading-none text-volt drop-shadow-[0_0_12px_rgba(31,230,7,0.9)]">♪</div>
                    )}
                    {activeLeadChannel === 2 && (
                      <div className="absolute left-1/2 top-[28%] grid h-20 w-20 -translate-x-1/2 place-items-center rounded-xl border border-volt/70 bg-volt/15 text-5xl font-bold text-volt shadow-[0_0_18px_rgba(31,230,7,0.8)]">in</div>
                    )}
                    {activeLeadChannel === 3 && (
                      <div className="absolute left-1/2 top-[27%] grid h-20 w-20 -translate-x-1/2 place-items-center rounded-full border border-volt/70 text-5xl text-volt shadow-[0_0_18px_rgba(31,230,7,0.7)]">✦</div>
                    )}
                  </div>
                  <div className="absolute bottom-0 right-[38%] h-[40%] w-[25%] rounded-t-[14px] border border-volt/50 bg-[#12372e]">
                    <div className="absolute inset-x-0 top-0 h-3 border-b border-volt/70" />
                  </div>
                  <div className="absolute bottom-0 right-[64%] h-[24%] w-[20%] rounded-t-[12px] border border-volt/50 bg-[#10352e]">
                    <div className="absolute inset-x-0 top-0 h-3 border-b border-volt/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {!showChannelSetup && cat.key !== "automation" && cat.key !== "creative" && cat.key !== "graphic" && !["organic-content-strategies", "campaign-localization"].includes(service.slug) && !hasResultsPath && (
        <>
          {/* Ideal for */}
          <section className="bg-aqua py-24 sm:py-28">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <SectionHeading eyebrow="Ideal for" title="Industries we *serve*" />
              <div className="mt-12 flex flex-wrap gap-3" data-stagger>
                {fit.map((i) => {
                  const II = INDUSTRY_ICONS[i.slug];
                  return (
                    <Link key={i.slug} to={`/industries/${i.slug}`} className="group flex items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-6 text-lg text-ink transition-colors duration-300 hover:bg-deep hover:text-white">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-deep transition-colors group-hover:bg-volt group-hover:text-ink">
                        <II size={18} />
                      </span>
                      {i.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Related */}
          <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <SectionHeading eyebrow={cat.name} title="Related *services*" />
                <Link to={`/services/${next.slug}`} className="group text-right" data-fade>
                  <span className="eyebrow text-[0.6rem] text-deep/50">Next service</span>
                  <span className="mt-2 block font-display text-2xl text-ink transition-colors group-hover:text-deep">{next.name} →</span>
                </Link>
              </div>
              <div className="mt-14 grid gap-5 md:grid-cols-3" data-stagger>
                {related.map((s, i) => (
                  <ServiceCard key={s.slug} s={s} index={i} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {hasResultsPath && (
        <section className="bg-deep py-20 text-white sm:py-28" aria-labelledby={`${service.slug}-results-path-heading`}>
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <h2 id={`${service.slug}-results-path-heading`} className="max-w-3xl text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.08] tracking-[-0.035em]">
              Your path to <span className="text-volt">results.</span>
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
              {(service.pageContent?.process ?? [
                { title: "Strategy Call", description: "Book a free strategy call to discuss your goals, challenges and requirements." },
                { title: "Discovery & Plan", description: "We study your business in depth and craft a personalized strategy and timeline." },
                { title: "Dedicated Team", description: "We assign a dedicated expert or team — no recruiting, training or managing on your side." },
                { title: "Execute & Scale", description: "We execute, track performance and keep you updated every step of the way." },
              ]).map((step, index) => (
                <article
                  key={step.title}
                  className="flex min-h-[250px] flex-col rounded-[24px] border border-white/10 bg-ink p-7 transition-all duration-500 hover:-translate-y-2 hover:border-volt/40 sm:p-8"
                >
                  <span className="font-display text-5xl text-volt/80">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 text-2xl leading-tight">{step.title}</h3>
                  <p className="mt-5 leading-relaxed text-aqua/65">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.slug === "ecommerce-store" ? (
        <MarketingPlanCTA
          title={"Get Your Free\nE-commerce *Growth Plan.*"}
          text="Book a free strategy call with a ZERVV specialist. We'll review your products, store and checkout journey, then give you a practical plan to improve conversions and grow sales."
        />
      ) : service.slug === "ui-ux-design" ? (
        <MarketingPlanCTA
          title={"Get your free\nUI/UX *plan.*"}
          text="Book a free strategy call with a ZERVV specialist. We'll review your site, user journeys and conversion goals, then give you a practical UI/UX plan you can act on, whether you work with us or not."
        />
      ) : service.slug === "content-creation" ? (
        <MarketingPlanCTA
          title={"Let's grow your\nStartups & Small *Businesses business.*"}
          text="Talk with ZERVV about a practical growth plan for your startups & small businesses business."
        />
      ) : service.slug === "web-design-development" ? (
        <MarketingPlanCTA
          title={"Get your free\nwebsite *quote.*"}
          text="Tell us about your website goals and get a clear, tailored quote from a ZERVV specialist."
        />
      ) : cat.key === "creative" || cat.key === "graphic" ? (
        <MarketingPlanCTA
          title={service.slug === "social-media-design"
            ? "Get your free\nSocial Media *Growth Plan.*"
            : "Get Your Free\nCreative *Growth Plan.*"}
        />
      ) : ((cat.key !== "creative" && cat.key !== "graphic") || MARKETING_PLAN_CTA_SLUGS.has(service.slug)) && !AI_PAGES_WITH_SHARED_CTA.has(service.slug) && !isSeoContentService && <MarketingPlanCTA />}
      {cat.key !== "creative" && cat.key !== "graphic" && !isSeoContentService && !hasResultsPath && !["lead-generation", "account-based-marketing", "paid-advertising"].includes(service.slug) && <CTASection />}
    </div>
  );
}
