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
        <p className="mt-7 text-lg text-aqua/80 sm:text-2xl" data-hero-fade data-delay="0.25">
          New Enrollments will be opened soon
        </p>
      </div>
    </main>
  );
}
