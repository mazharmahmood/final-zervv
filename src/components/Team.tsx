import { useEffect, useRef } from "react";
import { Mail, Phone } from "lucide-react";
import { CONTACT, CONTACT_EMAIL_COMPOSE_URL, TEAM, type TeamMember } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/anim";
import { Link } from "@/lib/router";
import { SectionHeading } from "./ui";

/** Unique team entrance: 3D unfold → green curtain wipe → scan line → letter-by-letter name. */
function useTeamAnimation(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".team-card");

      cards.forEach((card, i) => {
        const tl = gsap.timeline({
          delay: i * 0.18,
          scrollTrigger: { trigger: root, start: "top 78%", once: true },
        });
        tl.from(card, { rotationX: 55, rotationY: i === 0 ? 12 : i === 2 ? -12 : 0, y: 140, z: -200, opacity: 0, duration: 1.3, ease: "expo.out", transformOrigin: "50% 100%", clearProps: "transform,opacity" })
          .fromTo(card.querySelector(".team-curtain"), { scaleY: 1 }, { scaleY: 0, duration: 1.1, ease: "expo.inOut", transformOrigin: "50% 0%" }, 0.35)
          .from(card.querySelector(".team-photo"), { scale: 1.35, duration: 1.6, ease: "expo.out", clearProps: "transform" }, 0.45)
          .fromTo(card.querySelector(".team-scan"), { top: "-4%", opacity: 0 }, { top: "104%", opacity: 1, duration: 1.2, ease: "power2.inOut" }, 0.9)
          .to(card.querySelector(".team-scan"), { opacity: 0, duration: 0.2 }, 2.0)
          .from(card.querySelector(".team-head h3"), { y: 18, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }, 1.0)
          .from(card.querySelector(".team-role"), { y: 14, opacity: 0, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" }, 1.2)
          .fromTo(card.querySelector(".team-bar"), { width: 0 }, { width: 40, duration: 0.8, ease: "expo.out", clearProps: "width" }, 1.45);
      });

      // Desktop: cards drift at different speeds while scrolling
      mm.add("(min-width: 1024px)", () => {
        const speeds = [-40, 30, -20];
        cards.forEach((card, i) => {
          gsap.fromTo(
            card.querySelector(".team-float"),
            { y: -speeds[i % speeds.length] },
            { y: speeds[i % speeds.length], ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
    }, root);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [ref]);
}

/** "Our Team" — same members as zervv.com. Hover (or tap / focus) a card to reveal details. */
export function TeamSection() {
  const grid = useRef<HTMLDivElement>(null);
  useTeamAnimation(grid);
  return (
    <section className="relative overflow-hidden bg-deep py-24 text-white sm:py-32" id="team">
      <div className="grid-lines absolute inset-0" />
      <div className="absolute -right-40 top-20 h-[460px] w-[460px] rounded-full bg-volt/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <SectionHeading light title="The people behind *ZERVV.*" />

        <div ref={grid} className="mt-16 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: "1600px" }}>
          {TEAM.map((m) => (
            <TeamCard key={m.name} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Team card with interactive hover ----------------
   • 3D tilt toward the cursor
   • bright photo that darkens on hover
   • green viewfinder corners lock in
   • details pop up below the picture, contents arrive one by one */
function TeamCard({ m }: { m: TeamMember }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      ry((px - 0.5) * 14);
      rx(-(py - 0.5) * 14);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const item = "translate-y-4 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100";
  const delay = (n: number) => ({ transitionDelay: `${180 + n * 70}ms` });

  return (
    <div className="team-float" style={{ perspective: "1200px" }}>
      <article className="team-card group outline-none" tabIndex={0} aria-label={`${m.name}, ${m.role}`}>
        <div
          ref={frame}
          className="team-frame relative aspect-square overflow-hidden rounded-[28px] bg-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] transition-shadow duration-500 group-hover:shadow-[0_40px_80px_-30px_rgba(31,230,7,0.35)]"
          style={{ transformStyle: "preserve-3d", ["--mx" as string]: "50%", ["--my" as string]: "40%" }}
        >
          {/* bright photo by default */}
          <img
            src={m.photo}
            alt={`${m.name}, ${m.role} at ZERVV`}
            loading="lazy"
            className="team-photo h-full w-full object-cover object-top brightness-105 transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:brightness-90 group-hover:grayscale group-focus-within:brightness-90 group-focus-within:grayscale"
          />
          {/* on hover: whole photo turns grayscale with an even deep-teal tint */}
          <div className="pointer-events-none absolute inset-0 bg-deep/50 opacity-0 mix-blend-multiply transition-opacity duration-[900ms] group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true" />

          {/* viewfinder corners */}
          <span className="pointer-events-none absolute left-4 top-4 h-6 w-6 -translate-x-2 -translate-y-2 border-l-2 border-t-2 border-volt opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true" />
          <span className="pointer-events-none absolute right-4 top-4 h-6 w-6 -translate-y-2 translate-x-2 border-r-2 border-t-2 border-volt opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true" />


          {/* Entrance: green curtain + scan line */}
          <div className="team-curtain pointer-events-none absolute inset-0 z-10 origin-top bg-volt" style={{ transform: "scaleY(0)" }} aria-hidden="true">
            <div className="absolute inset-x-0 bottom-0 h-px bg-ink/30" />
          </div>
          <div className="team-scan pointer-events-none absolute inset-x-0 z-10 h-[2px] bg-volt opacity-0 shadow-[0_0_18px_4px_rgba(31,230,7,0.6)]" aria-hidden="true">
            <div className="absolute inset-x-0 -top-10 h-10 bg-gradient-to-t from-volt/25 to-transparent" />
          </div>

        </div>

        {/* Name heading — always clearly visible directly under the picture */}
        <div className="team-head mt-6">
          <h3 className="text-2xl text-white transition-colors duration-500 group-hover:text-volt group-focus-within:text-volt sm:text-3xl">{m.name}</h3>
          <p className="team-role mt-2 text-aqua/80">{m.role}</p>
          <span className="team-bar mt-4 block h-[3px] w-10 rounded-full bg-volt transition-[width] duration-700 group-hover:w-24 group-focus-within:w-24" />
        </div>

        {/* Details — pop up below the heading on hover (solid panel for readability) */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="pt-5">
              <div className="invisible relative origin-top -translate-y-3 overflow-hidden rounded-[22px] border border-white/20 bg-white/[0.07] p-6 opacity-0 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150 transition-[transform,opacity,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {/* glass highlights */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" aria-hidden="true" />
                <span className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-volt/20 blur-3xl" aria-hidden="true" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-deep/30" aria-hidden="true" />
                <div className="relative">
                <p className={`text-[0.72rem] font-bold uppercase tracking-[0.16em] text-volt ${item}`} style={delay(0)}>{m.role}</p>
                <p className={`mt-3 text-base leading-relaxed text-white ${item}`} style={delay(1)}>{m.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {m.focus.map((f, fi) => (
                    <span key={f} className={`rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md ${item}`} style={delay(2 + fi)}>
                      {f}
                    </span>
                  ))}
                </div>
                <div className={`mt-5 flex items-center gap-2 border-t border-white/10 pt-4 ${item}`} style={delay(5)}>
                  <a
                    href={CONTACT_EMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Email ${m.name}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-volt text-ink transition-colors duration-300 hover:bg-white"
                  >
                    <Mail size={16} />
                  </a>
                  <a
                    href={CONTACT.phoneHref}
                    aria-label="Call ZERVV"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 hover:border-volt hover:text-volt"
                  >
                    <Phone size={16} />
                  </a>
                  <Link to="/about?s=about-inquiry" className="ml-auto text-sm font-medium text-aqua transition-colors hover:text-volt">Get in touch</Link>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}