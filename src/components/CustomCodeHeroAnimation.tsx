import customCodeArtwork from "@/assets/custom-code-hero.png";

export function CustomCodeHeroAnimation() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" role="img" aria-label="Custom code website and application development illustration">
      <div
        className="absolute h-[78%] w-[78%] rounded-full bg-[#1fe607]/10 blur-[90px]"
        aria-hidden="true"
        data-hero-depth="24"
      />
      <img
        src={customCodeArtwork}
        alt=""
        fetchPriority="high"
        className="relative z-10 max-h-[620px] w-[118%] max-w-[760px] scale-[1.05] object-contain"
        data-hero-depth="18"
      />
    </div>
  );
}