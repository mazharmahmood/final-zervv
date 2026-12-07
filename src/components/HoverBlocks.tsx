import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export type HoverBlockItem = {
  number: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
};

const TONES = ["bg-mint text-ink", "bg-aqua text-ink", "bg-lavender text-ink", "bg-deep text-white"];

export function HoverBlocks({
  items,
  className = "",
}: {
  items: HoverBlockItem[];
  className?: string;
}) {
  const moveWithPointer = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--hover-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--hover-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--hover-tilt-x", `${(0.5 - y) * 5}deg`);
    event.currentTarget.style.setProperty("--hover-tilt-y", `${(x - 0.5) * 5}deg`);
  };

  const resetPointer = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--hover-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--hover-tilt-y", "0deg");
  };

  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {items.map((item, index) => (
        <article
          key={`${item.number}-${item.title}`}
          className={`hover-block-card group relative isolate flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[24px] p-5 shadow-[0_14px_36px_-24px_rgba(9,34,40,0.5)] outline-none sm:min-h-[230px] sm:rounded-[28px] sm:p-7 ${item.image ? "bg-deep text-white" : TONES[index % TONES.length]}`}
          onPointerMove={moveWithPointer}
          onPointerLeave={resetPointer}
          tabIndex={0}
        >
          {item.image && (
            <>
              <img
                src={item.image}
                alt={item.imageAlt ?? ""}
                loading="lazy"
                className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-deep/90 via-deep/45 to-deep/15" aria-hidden="true" />
            </>
          )}
          <div className="hover-block-spotlight pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-label text-[0.62rem] opacity-60">{item.number}</span>
            <ArrowUpRight
              size={18}
              className="transition-transform duration-500 group-hover:rotate-45 group-focus-visible:rotate-45"
              aria-hidden="true"
            />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl leading-tight sm:text-2xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-75 sm:text-base">{item.text}</p>
            <span className="mt-5 block h-[3px] w-8 rounded-full bg-volt transition-all duration-500 group-hover:w-16 group-focus-visible:w-16" />
          </div>
        </article>
      ))}
    </div>
  );
}
