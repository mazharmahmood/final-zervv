import { useEffect, useState } from "react";

const ROTATION_INTERVAL = 4000;

type IndustryExample = { industry: string; solution: string };

export function IndustrySpecificAIHeroAnimation({ examples }: { examples: IndustryExample[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches || examples.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % examples.length);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(interval);
  }, [activeIndex, examples.length, isPaused]);

  const activeExample = examples[activeIndex];
  if (!activeExample) return null;

  return (
    <div className="industry-ai-hero">
      <div className="industry-ai-chips" role="group" aria-label="Examples by industry">
        {examples.map((example, index) => (
          <button
            key={example.industry}
            type="button"
            className="industry-ai-chip"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            {example.industry}
          </button>
        ))}
      </div>
      <div className="industry-ai-spotlight">
        <p className="industry-ai-label">What AI can do for</p>
        <h2 key={activeExample.industry} className="industry-ai-solution">{activeExample.industry}</h2>
        <p className="industry-ai-description">{activeExample.solution}</p>
        <div className="industry-ai-progress" aria-hidden="true">
          <div
            key={activeExample.industry}
            className="industry-ai-progress-fill"
            style={{ animationPlayState: isPaused ? "paused" : "running" }}
          />
        </div>
      </div>
      <button
        type="button"
        className="industry-ai-toggle"
        onClick={() => setIsPaused((paused) => !paused)}
      >
        {isPaused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}
