import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { prefersReducedMotion } from "@/lib/anim";
import { Button } from "@/components/ui";

export type CreativeStory = {
  title: string;
  alt: string;
  media:
    | { type: "image"; src: string }
    | { type: "video"; src: string; poster?: string };
};

const CREATIVE_STORIES: CreativeStory[] = [
  {
    title: "Childcare business ownership",
    alt: "Start 2 Finish childcare business ownership campaign creative",
    media: { type: "image", src: "/paid-media/start2finish-ownership.webp" },
  },
  {
    title: "Childcare business startup class",
    alt: "Start 2 Finish childcare business startup class campaign creative",
    media: { type: "image", src: "/paid-media/start2finish-startup-class.webp" },
  },
  {
    title: "Foundation Friday",
    alt: "Start 2 Finish Foundation Friday campaign creative",
    media: { type: "image", src: "/paid-media/start2finish-foundation-friday.webp" },
  },
  {
    title: "Medicare plan guidance",
    alt: "AdvisorShare Medicare campaign creative explaining plan questions",
    media: { type: "image", src: "/paid-media/medicare-advisor-share.png" },
  },
  {
    title: "Medicare enrollment options",
    alt: "AdvisorShare campaign creative outlining Medicare plan options",
    media: { type: "image", src: "/paid-media/medicare-enrollment-options.png" },
  },
];

function ReelMedia({ story, duplicate }: { story: CreativeStory; duplicate: boolean }) {
  if (story.media.type === "video") {
    return (
      <video
        src={story.media.src}
        poster={story.media.poster}
        className="block h-full w-full object-cover"
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={duplicate ? undefined : story.alt}
        aria-hidden={duplicate || undefined}
      />
    );
  }

  return (
    <img
      src={story.media.src}
      alt={duplicate ? "" : story.alt}
      loading="lazy"
    />
  );
}

type Props = {
  title: ReactNode;
  description: string;
  stories?: readonly CreativeStory[];
};

export function PaidMediaCreativeReel({ title, description, stories = CREATIVE_STORIES }: Props) {
  const [playing, setPlaying] = useState(true);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const reelRef = useRef<HTMLDivElement>(null);
  const reelSetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reel = reelRef.current;
    const reelSet = reelSetRef.current;
    if (!reel || !reelSet || !playing || prefersReducedMotion()) return;

    let frame = 0;
    let previousTime = 0;
    const animate = (time: number) => {
      if (previousTime && !reel.matches(":hover") && !reel.matches(":focus-within")) {
        const distance = (time - previousTime) * 0.035 * (direction === "right" ? 1 : -1);
        const setWidth = reelSet.getBoundingClientRect().width;
        const nextPosition = reel.scrollLeft + distance;
        reel.scrollLeft = setWidth > 0
          ? ((nextPosition % setWidth) + setWidth) % setWidth
          : nextPosition;
      }
      previousTime = time;
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [direction, playing]);

  const setReelDirection = (nextDirection: "left" | "right") => {
    setDirection(nextDirection);
    setPlaying(true);
    if (prefersReducedMotion()) {
      const reel = reelRef.current;
      const setWidth = reelSetRef.current?.getBoundingClientRect().width ?? 0;
      if (!reel) return;
      const nextPosition = reel.scrollLeft + (nextDirection === "left" ? -520 : 520);
      reel.scrollLeft = setWidth > 0
        ? ((nextPosition % setWidth) + setWidth) % setWidth
        : nextPosition;
    }
  };

  return (
    <section className="overflow-hidden bg-lavender py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[clamp(2.2rem,4.7vw,4.7rem)] leading-[1.03]">{title}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-deep/75 sm:text-lg">{description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark">Free Strategy Call</Button>
              <Button to="/contact" variant="outline-dark">Get in touch</Button>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-3 pb-1 sm:flex" aria-label="Creative reel controls">
            <button
              type="button"
              aria-label="Reverse creative reel"
              onClick={() => setReelDirection("left")}
              className="grid h-12 w-12 place-items-center rounded-full text-ink transition-colors hover:bg-white"
            >
              <ArrowLeft size={21} />
            </button>
            <button
              type="button"
              aria-label={playing ? "Stop creative reel" : "Resume creative reel"}
              onClick={() => setPlaying((current) => !current)}
              className="grid h-12 w-12 place-items-center rounded-full bg-ink text-volt"
            >
              {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            <button
              type="button"
              aria-label="Move creative reel forward"
              onClick={() => setReelDirection("right")}
              className="grid h-12 w-12 place-items-center rounded-full text-ink transition-colors hover:bg-white"
            >
              <ArrowRight size={21} />
            </button>
          </div>
        </div>

        <div
          ref={reelRef}
          className="creative-reel no-scrollbar mt-12 overflow-x-auto pb-2"
          role="region"
          aria-label="Paid media campaign creative case studies"
          tabIndex={0}
        >
          <div className="creative-reel-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                ref={copy === 0 ? reelSetRef : undefined}
                className="creative-reel-set"
                aria-hidden={copy === 1}
              >
                <article className="creative-reel-feature group">
                  <ReelMedia story={stories[0]} duplicate={copy === 1} />
                </article>
                <div className="creative-reel-stack">
                  {[stories[1], stories[2]].map((story) => (
                    <article key={story.title} className="creative-reel-stack-card group">
                      <ReelMedia story={story} duplicate={copy === 1} />
                    </article>
                  ))}
                </div>
                <article className="creative-reel-feature group">
                  <ReelMedia story={stories[3]} duplicate={copy === 1} />
                </article>
                <div className="creative-reel-stack">
                  {stories.slice(4).map((story) => (
                    <article key={story.title} className="creative-reel-stack-card group">
                      <ReelMedia story={story} duplicate={copy === 1} />
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
