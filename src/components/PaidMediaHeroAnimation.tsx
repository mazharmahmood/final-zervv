import type { CSSProperties } from "react";
import { LOGO } from "@/components/Logo";
import "./PaidMediaHeroAnimation.css";

const PLATFORMS = ["Google Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads", "ChatGPT Ads"];

function PlatformMark({ platform }: { platform: string }) {
  if (platform === "Google Ads") {
    return <span className="paid-media-platform-letter" aria-hidden="true">G</span>;
  }
  if (platform === "Meta Ads") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 15.7c1.7-5.8 4-9.2 6.1-9.2 2.4 0 4.5 10.9 6.9 10.9 1.8 0 3-2.6 4-5.4" />
        <path d="M3.5 15.7c1.1 1.4 2.1 2.1 3.2 2.1 2.4 0 4.5-10.9 6.9-10.9 2.1 0 4.4 3.4 6.1 9.2" />
      </svg>
    );
  }
  if (platform === "LinkedIn Ads") {
    return <span className="paid-media-platform-linkedin" aria-hidden="true">in</span>;
  }
  if (platform === "TikTok Ads") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 4v10.6a4.1 4.1 0 1 1-3.1-4" />
        <path d="M14 4c.5 2.5 2.2 4.1 5 4.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2.8 7.1 4.1v8.2L12 19.2l-7.1-4.1V6.9z" />
      <path d="m12 2.8 7.1 4.1v8.2L12 19.2l-7.1-4.1V6.9z" transform="rotate(60 12 12)" />
      <path d="m12 2.8 7.1 4.1v8.2L12 19.2l-7.1-4.1V6.9z" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function PaidMediaHeroAnimation() {
  return (
    <div
      className="paid-media-hero-stage"
      role="img"
      aria-label={`Paid media ecosystem connecting ${PLATFORMS.join(", ")} with ZERVV for measurable growth.`}
    >
      <div className="paid-media-hero-orbit-ring" aria-hidden="true" />
      <div className="paid-media-hero-orbit-ring paid-media-hero-orbit-ring--inner" aria-hidden="true" />

      <div className="paid-media-hero-orbit" aria-hidden="true">
        {PLATFORMS.map((platform, index) => {
          const angle = `${index * 72}deg`;
          return (
            <div
              className="paid-media-hero-arm"
              key={platform}
              style={{ "--orbit-angle": angle } as CSSProperties}
            >
              <div className="paid-media-hero-tile">
                <div className="paid-media-hero-face">
                  <PlatformMark platform={platform} />
                  <span className="paid-media-hero-label">{platform}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="paid-media-hero-core" aria-hidden="true">
        <img src={LOGO.full} alt="" />
        <span>Measurable growth</span>
      </div>

      <div className="paid-media-hero-note" aria-hidden="true">
        <strong>Creatives that create demand</strong>
        <span>Ideas and campaigns built to earn attention and move your brand forward.</span>
      </div>
    </div>
  );
}
