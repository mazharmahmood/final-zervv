import type { CSSProperties, PointerEvent } from "react";
import { Button, Eyebrow } from "@/components/ui";

const PLAN_OUTCOMES = [
  {
    title: "Where the growth is",
    text: "Which accounts, services and platforms will move your pipeline first.",
  },
  {
    title: "What it will cost and return",
    text: "A budget split with expected pipeline, so you can take it to your CFO.",
  },
  {
    title: "Your first 90 days",
    text: "A step-by-step roadmap from kick-off to first measurable results.",
  },
];

const ROADMAP_BLOCKS = [
  { className: "roadmap-block--volt", depth: 16 },
  { className: "roadmap-block--aqua", depth: 22 },
  { className: "roadmap-block--deep", depth: 28 },
  { className: "roadmap-block--mint", depth: 34 },
  { className: "roadmap-block--volt-muted", depth: 40 },
  { className: "roadmap-block--deep-light", depth: 24 },
];

function RoadmapBlockField() {
  const moveWithPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--roadmap-pointer-x", `${(x + 1) * 50}%`);
    event.currentTarget.style.setProperty("--roadmap-pointer-y", `${(y + 1) * 50}%`);
    event.currentTarget.querySelectorAll<HTMLElement>(".roadmap-floating-block").forEach((block) => {
      const depth = Number(block.dataset.depth);
      block.style.setProperty("--roadmap-x", `${x * depth}px`);
      block.style.setProperty("--roadmap-y", `${y * depth}px`);
      block.style.setProperty("--roadmap-tilt-x", `${-y * 7}deg`);
      block.style.setProperty("--roadmap-tilt-y", `${x * 7}deg`);
    });
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--roadmap-pointer-x", "50%");
    event.currentTarget.style.setProperty("--roadmap-pointer-y", "50%");
    event.currentTarget.querySelectorAll<HTMLElement>(".roadmap-floating-block").forEach((block) => {
      block.style.setProperty("--roadmap-x", "0px");
      block.style.setProperty("--roadmap-y", "0px");
      block.style.setProperty("--roadmap-tilt-x", "0deg");
      block.style.setProperty("--roadmap-tilt-y", "0deg");
    });
  };

  return (
    <div
      className="roadmap-block-field relative min-h-[400px] overflow-hidden sm:min-h-[480px] lg:min-h-[min(72svh,560px)]"
      onPointerMove={moveWithPointer}
      onPointerLeave={resetPointer}
      aria-hidden="true"
    >
      <div className="roadmap-block-cursor-glow pointer-events-none absolute inset-0" />
      {ROADMAP_BLOCKS.map((block, index) => (
        <span
          key={block.className}
          className={`roadmap-floating-block ${block.className}`}
          data-depth={block.depth}
          style={{ "--block-delay": `${index * -0.7}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

type MarketingPlanCTAProps = {
  title?: string;
  text?: string;
};

function CustomTitle({ title }: { title: string }) {
  return (
    <>
      {title.split("\n").map((line, lineIndex) => (
        <span key={`${lineIndex}-${line}`} className={lineIndex > 0 ? "block" : undefined}>
          {line.split(/(\*[^*]+\*)/g).map((part, partIndex) =>
            part.startsWith("*") && part.endsWith("*") ? (
              <span key={`${partIndex}-${part}`} className="text-volt">{part.slice(1, -1)}</span>
            ) : (
              part
            ),
          )}
        </span>
      ))}
    </>
  );
}

export function MarketingPlanCTA({ title, text }: MarketingPlanCTAProps) {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink py-10 text-white sm:py-12 lg:py-8">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-volt/[0.07] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-10 lg:px-10">
        <div className="relative z-10">
          <div data-fade>
            <Eyebrow light>Complimentary performance marketing roadmap</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.25rem,4vw,4.25rem)] leading-[0.98]">
              {title ? (
                <CustomTitle title={title} />
              ) : (
                <>
                  Get your free
                  <span className="block text-volt">marketing plan now.</span>
                </>
              )}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-aqua/75 sm:text-lg">
              {text ?? "In one call, a senior strategist looks at your targets and comes back with a plan you can use, whether you work with us or not."}
            </p>
          </div>

          <div className="mt-5 divide-y divide-white/15 border-y border-white/15" data-stagger>
            {PLAN_OUTCOMES.map((item, index) => (
              <article key={item.title} className="group py-3.5">
                <div className="flex items-start gap-4">
                  <span className="mt-1 font-label text-[0.6rem] text-volt">0{index + 1}</span>
                  <div>
                    <h3 className="text-base font-semibold text-white transition-colors group-hover:text-volt sm:text-lg">{item.title}</h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-aqua/65">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3" data-fade data-delay="0.2">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/contact" variant="ghost">Get in touch</Button>
          </div>
        </div>

        <RoadmapBlockField />
      </div>
    </section>
  );
}
