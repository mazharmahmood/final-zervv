import { LOGO_BADGE as logoBadge, LOGO_EMBLEM as logoEmblem, LOGO_FULL as logoFull } from "@/assets/brand/logos";
import { cn } from "@/utils/cn";

/**
 * Official ZERVV logo assets — used as-is (no recolouring, no distortion).
 * full   → horizontal logo (green emblem + white wordmark) for dark backgrounds
 * emblem → green emblem only
 * badge  → emblem inside dark circular badge (works on light backgrounds)
 */
export const LOGO = { full: logoFull, emblem: logoEmblem, badge: logoBadge };

type Props = { variant?: "full" | "emblem" | "badge"; className?: string; alt?: string };

export function Logo({ variant = "full", className, alt = "ZERVV" }: Props) {
  const src = LOGO[variant];
  // Natural aspect ratios preserved: full 1600×330, emblem 373×330, badge 1:1
  const ratio = variant === "full" ? "1600 / 330" : variant === "emblem" ? "373 / 330" : "1 / 1";
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={cn("block h-auto select-none object-contain", className)}
      style={{ aspectRatio: ratio }}
    />
  );
}
  