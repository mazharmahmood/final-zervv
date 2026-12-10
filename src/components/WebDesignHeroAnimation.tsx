import { Code2, Funnel, PanelsTopLeft, Sparkles } from "lucide-react";

const PLATFORM_CARDS = [
  { className: "web-platform-tile--code", icon: Code2, label: "Custom code" },
  { className: "web-platform-tile--funnel", icon: Funnel, label: "GoHighLevel" },
  { className: "web-platform-tile--ai", icon: Sparkles, label: "Lovable, Webflow and AI sites" },
  { className: "web-platform-tile--wordpress", icon: PanelsTopLeft, label: "WordPress" },
];

export function WebDesignHeroAnimation() {
  return (
    <div className="web-platform-stage" role="img" aria-label="Custom code, GoHighLevel, AI site builders and WordPress connected through ZERVV">
      <svg className="web-platform-flow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M22 18 50 50 78 24M22 76 50 50 78 82" />
      </svg>
      {PLATFORM_CARDS.map(({ className, icon: Icon, label }) => (
        <div key={label} className={`web-platform-tile ${className}`}>
          <Icon size={34} strokeWidth={1.7} aria-hidden="true" />
          <span>{label}</span>
        </div>
      ))}
      <div className="web-platform-hub" aria-hidden="true">ZERVV</div>
    </div>
  );
}
