import { LOGO } from "./Logo";
import { cn } from "@/utils/cn";

type Ring = {
  radius: number; // % of container (50 = edge)
  duration: number; // seconds per revolution
  reverse?: boolean;
  offset?: number; // starting angle in degrees
  dashed?: boolean;
  items: string[];
};

const RINGS: Ring[] = [
  {
    radius: 47,
    duration: 70,
    offset: -90,
    items: ["Lead Generation", "Paid Advertising", "UI/UX Design", "Landing Pages", "Advertising Creatives", "Logo Design"],
  },
  {
    radius: 31,
    duration: 50,
    reverse: true,
    offset: -60,
    dashed: true,
    items: ["Email & SMS", "Marketing Automation", "CRM Integration", "Customer Support"],
  },
];

/** Hero orbit — official ZERVV emblem at the centre with services rotating around it. */
export function Orbit({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden="true">
      {/* soft brand glow */}
      <div className="absolute inset-[22%] rounded-full bg-volt/15 blur-[70px]" />

      {RINGS.map((ring, ri) => {
        const size = ring.radius * 2;
        const spin = { animation: `orbit-spin ${ring.duration}s linear infinite${ring.reverse ? " reverse" : ""}` };
        const counter = { animation: `orbit-spin ${ring.duration}s linear infinite${ring.reverse ? "" : " reverse"}` };
        return (
          <div key={ri} className="absolute inset-0">
            {/* ring line */}
            <div
              className={cn("absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border", ring.dashed ? "border-dashed border-aqua/20" : "border-aqua/15")}
              style={{ width: `${size}%`, height: `${size}%` }}
            />
            {/* static glow — 2nd ring through 2nd-last ring (outer ring stays unlit) */}
            {ri !== 0 && (
            <div
              className={cn("ring-glow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border", ring.dashed && "border-dashed")}
              style={{ width: `${size}%`, height: `${size}%` }}
            />
            )}
            {/* rotating layer with services */}
            <div className="absolute inset-0" style={spin}>
              {ring.items.map((label, i) => {
                const angle = ((ring.offset ?? 0) + (360 / ring.items.length) * i) * (Math.PI / 180);
                const left = 50 + ring.radius * Math.cos(angle);
                const top = 50 + ring.radius * Math.sin(angle);
                return (
                  <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
                    <div style={counter}>
                      <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-ink/70 px-3.5 py-1.5 text-[0.78rem] font-medium text-white/90 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md xl:text-[0.85rem]">
                        <span className="h-1.5 w-1.5 rounded-full bg-volt shadow-[0_0_8px_#1FE607]" />
                        {label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* ripple — a single glowing line travels outward, ends, then the next one starts */}
      <div className="ring-ripple pointer-events-none absolute left-1/2 top-1/2 h-[38%] w-[38%] rounded-full" />

      {/* centre: Z emblem in circle */}
      <div className="absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute -inset-[14%] rounded-full border border-volt/25" />
        <div className="ring-glow absolute -inset-[14%] rounded-full border" />
        <div className="absolute inset-0 rounded-full border-2 border-volt/70 bg-ink shadow-[0_0_60px_-10px_rgba(31,230,7,0.55),inset_0_0_40px_rgba(31,230,7,0.08)]">
          <div className="absolute inset-0 grid place-items-center" data-img-reveal="up">
            <img src={LOGO.emblem} alt="" className="h-auto w-[50%]" style={{ aspectRatio: "373 / 330" }} />
          </div>
        </div>
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-volt px-3 py-1 font-label text-[0.6rem] font-semibold tracking-[0.18em] text-ink">
          ZERVV
        </span>
      </div>
    </div>
  );
}