import { useEffect, useState } from "react";

const SCENE_INTERVAL = 5000;

export function AIMarketingHeroAnimation() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveScene((current) => (current + 1) % 4);
    }, SCENE_INTERVAL);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="ai-marketing-stage" role="img" aria-label="AI marketing workflow animation">
      <div className={`ai-marketing-scene ${activeScene === 0 ? "is-active" : ""}`} aria-hidden="true">
        <div className="ai-marketing-box ai-marketing-prompt ai-marketing-item" style={{ animationDelay: "0s" }}>
          New product launch brief
        </div>
        {["Social post", "Blog article", "Ad copy and visuals", "Video script"].map((item, index) => (
          <div
            key={item}
            className="ai-marketing-box ai-marketing-item"
            style={{ animationDelay: `${(index + 1) * 0.14}s` }}
          >
            {item}
            <span className="ai-marketing-tag">Reviewed</span>
          </div>
        ))}
      </div>

      <div className={`ai-marketing-scene ${activeScene === 1 ? "is-active" : ""}`} aria-hidden="true">
        {[
          { title: "Email to new visitors", text: "Here's where to start.", color: "pink" },
          { title: "SMS to cart leavers", text: "Your basket is still waiting.", color: "volt" },
          { title: "Ad for loyal customers", text: "See what's new for you.", color: "aqua" },
        ].map((item, index) => (
          <div key={item.title} className="ai-marketing-box ai-marketing-item" style={{ animationDelay: `${index * 0.18}s` }}>
            <span className={`ai-marketing-dot ai-marketing-dot-${item.color}`} />
            <p><strong>{item.title}</strong><br />{item.text}</p>
          </div>
        ))}
      </div>

      <div className={`ai-marketing-scene ${activeScene === 2 ? "is-active" : ""}`} aria-hidden="true">
        <h2 className="font-display text-xl text-white">Testing creatives</h2>
        <div className="ai-marketing-bars">
          {[42, 58, 35, 94, 50].map((height, index) => (
            <i
              key={height + index}
              className={index === 3 ? "is-winner" : ""}
              style={{ height: `${height}%`, animationDelay: `${index * 0.14}s` }}
            />
          ))}
        </div>
        <div className="ai-marketing-box ai-marketing-item" style={{ animationDelay: "0.7s" }}>
          Winning ad found <span className="ai-marketing-tag">Budget shifted</span>
        </div>
      </div>

      <div className={`ai-marketing-scene ${activeScene === 3 ? "is-active" : ""}`} aria-hidden="true">
        <h2 className="font-display text-xl text-white">What's working</h2>
        <svg viewBox="0 0 400 190" preserveAspectRatio="none" className="ai-marketing-chart">
          <path pathLength="1" d="M4 170C60 160 80 120 130 130S210 100 250 85 330 60 396 12" />
        </svg>
        <div className="ai-marketing-box ai-marketing-item" style={{ animationDelay: "0.55s" }}>
          <p><strong>Next step:</strong> Send more of the winning message to your most engaged segment.</p>
        </div>
      </div>
    </div>
  );
}
