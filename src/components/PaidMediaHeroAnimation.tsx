import { LOGO } from "@/components/Logo";
import "./PaidMediaHeroAnimation.css";

export function PaidMediaHeroAnimation() {
  return (
    <svg
      className="paid-media-hero-viz"
      viewBox="0 0 520 440"
      role="img"
      aria-labelledby="paid-media-hero-viz-title paid-media-hero-viz-description"
    >
      <title id="paid-media-hero-viz-title">Paid media growth system</title>
      <desc id="paid-media-hero-viz-description">
        Seven ad platforms feed into one team, followed by a rising measurable growth line.
      </desc>
      <g className="paid-media-hero-viz-paths" aria-hidden="true">
        <path d="M62 40 C170 40 170 220 260 220" />
        <path d="M62 100 C170 100 170 220 260 220" />
        <path d="M62 160 C170 160 170 220 260 220" />
        <path d="M62 220 L260 220" />
        <path d="M62 280 C170 280 170 220 260 220" />
        <path d="M62 340 C170 340 170 220 260 220" />
        <path d="M62 400 C170 400 170 220 260 220" />
      </g>
      <g className="paid-media-hero-viz-nodes" aria-hidden="true">
        <circle cx="46" cy="40" r="16" />
        <circle cx="46" cy="100" r="16" />
        <circle cx="46" cy="160" r="16" />
        <circle cx="46" cy="220" r="16" />
        <circle cx="46" cy="280" r="16" />
        <circle cx="46" cy="340" r="16" />
        <circle cx="46" cy="400" r="16" />
      </g>
      <circle className="paid-media-hero-viz-ring" cx="278" cy="220" r="44" aria-hidden="true" />
      <circle className="paid-media-hero-viz-hub" cx="278" cy="220" r="44" aria-hidden="true" />
      <image href={LOGO.full} x="238" y="211.75" width="80" height="16.5" aria-hidden="true" />
      <polyline className="paid-media-hero-viz-growth" points="326,220 370,196 405,208 450,140 500,60" aria-hidden="true" />
      <circle className="paid-media-hero-viz-end-ring" cx="500" cy="60" r="7" aria-hidden="true" />
      <circle className="paid-media-hero-viz-end" cx="500" cy="60" r="7" aria-hidden="true" />
      <text className="paid-media-hero-viz-end-label" x="500" y="92" textAnchor="end">
        Measurable growth
      </text>
      <text className="paid-media-hero-viz-caption" x="46" y="428" textAnchor="middle">
        7 platforms
      </text>
    </svg>
  );
}
