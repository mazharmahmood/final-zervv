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

export type CreativeShowcaseItem = {
  type: "image" | "video";
  src: string;
  label: string;
  alt: string;
  stackGroup?: string;
  poster?: string;
  shape?: "square" | "tall" | "reel" | "feature" | "stackNarrow";
};

export const PAID_MEDIA_CREATIVE_STORIES: CreativeStory[] = [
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
];

type ShowcaseGroup = {
  id: string;
  items: CreativeShowcaseItem[];
};

function groupShowcaseItems(items: readonly CreativeShowcaseItem[]): ShowcaseGroup[] {
  return items.reduce<ShowcaseGroup[]>((groups, item, index) => {
    const previous = groups[groups.length - 1];
    if (item.stackGroup && previous?.id === item.stackGroup) {
      previous.items.push(item);
    } else {
      groups.push({ id: item.stackGroup ?? `item-${index}`, items: [item] });
    }
    return groups;
  }, []);
}

function ShowcaseMedia({
  item,
  duplicate,
  playing,
}: {
  item: CreativeShowcaseItem;
  duplicate: boolean;
  playing: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (item.type !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    const showVideo = () => {
      if (video.getAttribute("src") === null) {
        video.src = item.src;
        video.load();
      }
      if (playing) {
        void video.play().catch((error: unknown) => {
          console.error("Could not play paid media showcase video.", error);
        });
      } else {
        video.pause();
      }
    };

    const viewport = video.closest(".creative-showcase-viewport");
    if (!("IntersectionObserver" in window)) {
      showVideo();
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) showVideo();
      else video.pause();
    }, { root: viewport, rootMargin: "160px" });
    observer.observe(video);
    return () => observer.disconnect();
  }, [item.src, item.type, playing]);

  if (item.type === "video") {
    return (
      <video
        ref={videoRef}
        poster={item.poster}
        data-src={item.src}
        className="creative-showcase-art"
        muted
        loop
        playsInline
        autoPlay={playing}
        preload="metadata"
        aria-label={duplicate ? undefined : item.alt}
        aria-hidden={duplicate || undefined}
      />
    );
  }

  return (
    <div
      className="creative-showcase-image"
      role={duplicate ? undefined : "img"}
      aria-label={duplicate ? undefined : item.alt}
      aria-hidden={duplicate || undefined}
    >
      <img className="creative-showcase-backdrop" src={item.src} alt="" aria-hidden="true" loading="lazy" />
      <img className="creative-showcase-art" src={item.src} alt="" aria-hidden="true" loading="lazy" />
    </div>
  );
}

function AgencyCreativeShowcase({
  title,
  description,
  items,
}: {
  title: ReactNode;
  description: string;
  items: readonly CreativeShowcaseItem[];
}) {
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLElement>(null);
  const positionRef = useRef(0);
  const loopWidthRef = useRef(0);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const nudgeRef = useRef<{ from: number; to: number; started: number } | null>(null);
  const groups = groupShowcaseItems(items);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    const measure = () => {
      const previousWidth = loopWidthRef.current;
      loopWidthRef.current = firstSet.scrollWidth;
      if (previousWidth === 0 && loopWidthRef.current > 0) {
        positionRef.current = loopWidthRef.current;
        track.style.setProperty("--creative-offset", `${-positionRef.current}px`);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(firstSet);
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!playing) return;

    let frame = 0;
    let previousTime = 0;
    const animate = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      const loopWidth = loopWidthRef.current;

      if (nudgeRef.current) {
        const nudge = nudgeRef.current;
        const progress = Math.min((time - nudge.started) / 420, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        positionRef.current = nudge.from + (nudge.to - nudge.from) * eased;
        if (progress === 1) nudgeRef.current = null;
      } else if (!hoveredRef.current && !focusedRef.current) {
        positionRef.current += elapsed * 0.036;
      }

      if (loopWidth > 0) {
        if (positionRef.current >= loopWidth * 2) positionRef.current -= loopWidth;
        if (positionRef.current < 0) positionRef.current += loopWidth;
      }
      trackRef.current?.style.setProperty("--creative-offset", `${-positionRef.current}px`);
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const nudge = (direction: "left" | "right") => {
    const loopWidth = loopWidthRef.current;
    const cardWidth = firstCardRef.current?.getBoundingClientRect().width ?? 240;
    const distance = cardWidth + 14;
    let from = positionRef.current;
    let target = from + (direction === "right" ? distance : -distance);
    if (loopWidth > 0 && target < 0) {
      from += loopWidth;
      target += loopWidth;
    } else if (loopWidth > 0 && target >= loopWidth * 2) {
      from -= loopWidth;
      target -= loopWidth;
    }

    if (prefersReducedMotion()) {
      positionRef.current = target;
      trackRef.current?.style.setProperty("--creative-offset", `${-target}px`);
      return;
    }

    setPlaying(true);
    positionRef.current = from;
    trackRef.current?.style.setProperty("--creative-offset", `${-from}px`);
    nudgeRef.current = { from, to: target, started: performance.now() };
  };

  const renderGroups = (duplicate: boolean) => groups.map((group, index) => (
    <div
      key={`${duplicate ? "copy" : "original"}-${group.id}-${index}`}
      className={`creative-showcase-group ${group.items.length > 1 ? "creative-showcase-stack" : ""}${group.items[0]?.shape === "stackNarrow" ? " creative-showcase-stack--narrow" : ""}${group.items[0]?.shape === "reel" ? " creative-showcase-group--reel" : ""}${group.items[0]?.shape === "feature" ? " creative-showcase-group--feature" : ""}`}
    >
      {group.items.map((item, itemIndex) => (
        <article
          key={`${item.src}-${itemIndex}`}
          ref={!duplicate && index === 0 && itemIndex === 0 ? firstCardRef : undefined}
          className={`creative-showcase-card creative-showcase-card--${item.type}${item.shape ? ` creative-showcase-card--${item.shape}` : ""}`}
        >
          <ShowcaseMedia item={item} duplicate={duplicate} playing={playing} />
          <span className="creative-showcase-label" aria-hidden="true">{item.label}</span>
        </article>
      ))}
    </div>
  ));

  return (
    <section className="creative-showcase-section">
      <div className="creative-showcase-header mx-auto max-w-[1440px] px-5 pb-9 pt-16 sm:px-8 sm:pb-11 sm:pt-24 lg:px-10">
        <div className="creative-showcase-heading">
          <div className="creative-showcase-copy">
            <h2 className="creative-showcase-title">{title}</h2>
            <p className="creative-showcase-description">{description}</p>
            <div className="creative-showcase-ctas">
              <Button to="/contact" variant="dark">Free Strategy Call</Button>
              <Button to="/contact" variant="outline-dark">Get in touch</Button>
            </div>
          </div>
          <div className="creative-showcase-controls" aria-label="Creative showcase controls">
            <button type="button" aria-label="Scroll creatives left" onClick={() => nudge("left")}>
              <ArrowLeft size={20} strokeWidth={1.6} />
            </button>
            <button type="button" aria-label={playing ? "Pause creatives" : "Play creatives"} onClick={() => setPlaying((current) => !current)}>
              {playing ? <Pause size={18} strokeWidth={1.6} /> : <Play size={18} strokeWidth={1.6} />}
            </button>
            <button type="button" aria-label="Scroll creatives right" onClick={() => nudge("right")}>
              <ArrowRight size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="creative-showcase-viewport"
        role="region"
        aria-label="Paid media campaign creative examples"
        tabIndex={0}
        onMouseEnter={() => { hoveredRef.current = true; }}
        onMouseLeave={() => { hoveredRef.current = false; }}
        onFocus={() => { focusedRef.current = true; }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focusedRef.current = false;
        }}
      >
        <div ref={trackRef} className="creative-showcase-track">
          <div className="creative-showcase-set" aria-hidden="true">
            {renderGroups(true)}
          </div>
          <div ref={firstSetRef} className="creative-showcase-set">
            {renderGroups(false)}
          </div>
          <div className="creative-showcase-set" aria-hidden="true">
            {renderGroups(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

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
  showcaseItems?: readonly CreativeShowcaseItem[];
  layout?: "standard" | "agency";
};

function StandardCreativeReel({
  title,
  description,
  stories = PAID_MEDIA_CREATIVE_STORIES,
}: Props) {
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
                {stories.map((story) => (
                  <article key={story.title} className="creative-reel-feature group">
                    <ReelMedia story={story} duplicate={copy === 1} />
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PaidMediaCreativeReel(props: Props) {
  if (props.layout === "agency") {
    return (
      <AgencyCreativeShowcase
        title={props.title}
        description={props.description}
        items={props.showcaseItems ?? []}
      />
    );
  }
  return <StandardCreativeReel {...props} />;
}
