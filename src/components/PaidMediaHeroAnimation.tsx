import type { CSSProperties } from "react";
import { LOGO } from "@/components/Logo";
import "./PaidMediaHeroAnimation.css";

const PLATFORMS = ["Google Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads", "ChatGPT Ads"];

function PlatformMark({ platform }: { platform: string }) {
  if (platform === "Google Ads") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285f4" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.2z" />
        <path fill="#34a853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" />
        <path fill="#fbbc05" d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9z" />
        <path fill="#ea4335" d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6z" />
      </svg>
    );
  }
  if (platform === "Meta Ads") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 15.7c1.7-5.8 4-9.2 6.1-9.2 2.4 0 4.5 10.9 6.9 10.9 1.8 0 3-2.6 4-5.4" stroke="#0866ff" strokeWidth="2.2" />
        <path d="M3.5 15.7c1.1 1.4 2.1 2.1 3.2 2.1 2.4 0 4.5-10.9 6.9-10.9 2.1 0 4.4 3.4 6.1 9.2" stroke="#4aa3ff" strokeWidth="2.2" />
      </svg>
    );
  }
  if (platform === "LinkedIn Ads") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2" />
        <path fill="#fff" d="M6.5 9.5h2.4V17H6.5zM7.7 5.8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM10.5 9.5h2.3v1c.4-.7 1.3-1.2 2.4-1.2 2.3 0 2.8 1.5 2.8 3.5V17h-2.4v-3.7c0-.9 0-2-1.2-2s-1.5.9-1.5 1.9V17h-2.4z" />
      </svg>
    );
  }
  if (platform === "TikTok Ads") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M11 5v10.5a3 3 0 1 1-3-3M11 5c.4 2.4 2 4 4.5 4.2" transform="translate(-1 -1)" stroke="#25f4ee" strokeWidth="2.2" />
        <path d="M11 5v10.5a3 3 0 1 1-3-3M11 5c.4 2.4 2 4 4.5 4.2" transform="translate(1 1)" stroke="#fe2c55" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="#10a37f" strokeWidth="1.8" strokeLinejoin="round">
        <path d="m12 2.5 7.5 4.3v8.6L12 19.7l-7.5-4.3V6.8z" />
        <path d="m12 2.5 7.5 4.3v8.6L12 19.7l-7.5-4.3V6.8z" transform="rotate(60 12 12)" stroke="#dff2f5" opacity=".75" />
        <path d="m12 2.5 7.5 4.3v8.6L12 19.7l-7.5-4.3V6.8z" transform="rotate(120 12 12)" opacity=".5" />
      </g>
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

    </div>
  );
}
