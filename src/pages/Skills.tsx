import { useSeo } from "@/lib/seo";

export default function Skills() {
  useSeo(
    "Zervv Skills — Practical-Based Learning System",
    "Learn through Zervv's practical-based learning system.",
  );

  return (
    <main className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-deep text-white">
      <div className="relative z-10 mx-auto px-5 text-center">
        <h1
          className="font-display text-[clamp(3.5rem,7vw,7.5rem)] leading-none tracking-[-0.055em]"
          data-hero
        >
          Zervv <span className="text-[#9eff00]">Skills</span>
        </h1>
      </div>
    </main>
  );
}
