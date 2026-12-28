import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui";
import { Link } from "@/lib/router";

const OUTPUTS = [
  "Lead captured, CRM updated",
  "Reply drafted and sent",
  "Appointment booked",
  "Weekly report ready",
];

export function AutomationHero({ description }: { description: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [activeOutput, setActiveOutput] = useState(-1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = new Set<Animation>();
    let messageIndex = 0;
    const sendMessage = () => {
      const stage = stageRef.current;
      const node = nodeRef.current;
      const chips = chipsRef.current.filter((chip): chip is HTMLDivElement => chip !== null);
      if (!stage || !node || chips.length === 0) return;

      const chipIndex = messageIndex % chips.length;
      const chip = chips[chipIndex];
      if (!chip) return;
      const message = chip.getBoundingClientRect();
      const center = node.getBoundingClientRect();
      const distanceX = center.left + center.width / 2 - (message.left + message.width / 2);
      const distanceY = center.top + center.height / 2 - (message.top + message.height / 2);
      const rotation = ((messageIndex * 37) % 14) - 7;
      const outputIndex = messageIndex % OUTPUTS.length;
      messageIndex += 1;

      const animation = chip.animate(
        [
          { transform: `translate(0, 0) rotate(${rotation}deg) scale(1)`, opacity: 0 },
          { transform: `translate(${distanceX * 0.1}px, ${distanceY * 0.05}px) rotate(${rotation}deg)`, opacity: 1, offset: 0.12 },
          { transform: `translate(${distanceX * 0.72}px, ${distanceY * 0.72}px) rotate(${rotation * 0.3}deg) scale(0.7)`, opacity: 1, offset: 0.74 },
          { transform: `translate(${distanceX}px, ${distanceY}px) rotate(0deg) scale(0.15)`, opacity: 0 },
        ],
        { duration: 2500, easing: "ease-in-out" },
      );
      animations.add(animation);
      animation.onfinish = () => {
        animations.delete(animation);
        setActiveOutput(outputIndex);
      };
    };

    sendMessage();
    const messageTimer = window.setInterval(sendMessage, 1050);

    return () => {
      window.clearInterval(messageTimer);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-deep px-0 py-24 text-white sm:py-28 lg:py-0 lg:pt-[76px]">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-32 h-[620px] w-[620px] rounded-full bg-volt/[0.08] blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-10">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-aqua/65">
            <Link to="/" className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <span className="h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
              Home
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">AI &amp; Automation</span>
          </nav>
          <h1 className="mt-6 max-w-[760px] font-display text-[clamp(3.35rem,5.2vw,5.35rem)] leading-[0.94] tracking-[-0.045em]">
            Work smarter. Grow faster.
            <span className="mt-2 block text-volt">Let AI handle the busywork.</span>
          </h1>
          <p className="mt-7 max-w-[580px] text-base leading-[1.65] text-aqua/75 sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="relative h-[360px] overflow-hidden rounded-[24px] border border-white/10 bg-ink/75 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] bg-[length:22px_22px] p-4 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.75)] sm:h-[380px] sm:rounded-[30px] sm:p-6"
          aria-label="Animation of enquiries passing through ZERVV and becoming completed tasks"
        >
          <div ref={(element) => { chipsRef.current[0] = element; }} className="absolute left-[3%] top-[13%] z-10 flex max-w-[46%] items-center gap-2 rounded-lg border border-ink/10 border-l-4 border-l-volt bg-white px-3 py-2 text-[0.65rem] font-medium text-ink opacity-0 shadow-lg motion-reduce:opacity-100 sm:text-sm">
            <span className="truncate">New lead from Instagram ad</span>
          </div>
          <div ref={(element) => { chipsRef.current[1] = element; }} className="absolute left-[3%] top-[34%] z-10 flex max-w-[46%] items-center gap-2 rounded-lg border border-ink/10 border-l-4 border-l-volt bg-white px-3 py-2 text-[0.65rem] font-medium text-ink opacity-0 shadow-lg motion-reduce:opacity-100 sm:text-sm">
            <span className="truncate">Can I get a quote?</span>
          </div>
          <div ref={(element) => { chipsRef.current[2] = element; }} className="absolute left-[3%] top-[57%] z-10 flex max-w-[46%] items-center gap-2 rounded-lg border border-ink/10 border-l-4 border-l-volt bg-white px-3 py-2 text-[0.65rem] font-medium text-ink opacity-0 shadow-lg motion-reduce:opacity-100 sm:text-sm">
            <span className="truncate">Demo request via form</span>
          </div>
          <div ref={(element) => { chipsRef.current[3] = element; }} className="absolute left-[3%] top-[78%] z-10 flex max-w-[46%] items-center gap-2 rounded-lg border border-ink/10 border-l-4 border-l-volt bg-white px-3 py-2 text-[0.65rem] font-medium text-ink opacity-0 shadow-lg motion-reduce:opacity-100 sm:text-sm">
            <span className="truncate">Need to reschedule</span>
          </div>

          <div
            ref={nodeRef}
            className="absolute left-[42%] top-1/2 z-20 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-volt font-display text-xs font-bold tracking-wide text-ink shadow-[0_0_40px_rgba(31,230,7,0.35)] sm:left-[47%] sm:h-[92px] sm:w-[92px] sm:text-base"
          >
            <span className="absolute -inset-2 rounded-full border border-volt/50 motion-safe:animate-ping motion-reduce:animate-none" aria-hidden="true" />
            <span className="relative">ZERVV</span>
          </div>

          <div className="absolute right-[3%] top-1/2 z-10 grid w-[48%] -translate-y-1/2 gap-2 sm:w-[34%] sm:gap-3">
            {OUTPUTS.map((output, index) => (
              <div
                key={output}
                className={`flex min-h-[48px] items-center gap-2 rounded-xl border px-2.5 py-2 text-[0.65rem] leading-tight transition-colors duration-300 sm:min-h-[56px] sm:gap-3 sm:px-3.5 sm:text-sm ${
                  activeOutput === index
                    ? "border-volt/50 bg-volt/10 text-white"
                    : "border-white/10 bg-ink/80 text-aqua/65"
                }`}
              >
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                  activeOutput === index ? "border-volt bg-volt text-ink" : "border-white/20 text-transparent"
                }`}>
                  <Check size={12} strokeWidth={3} />
                </span>
                {output}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
