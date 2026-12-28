import wordpressArtwork from "@/assets/wordpress-hero-new.png";

export function WordPressHeroAnimation() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      role="img"
      aria-label="WordPress website editing and responsive design illustration"
    >
      <div
        className="absolute h-[78%] w-[78%] rounded-full bg-[#1fe607]/10 blur-[90px]"
        aria-hidden="true"
        data-hero-depth="24"
      />
      <img
        src={wordpressArtwork}
        alt=""
        fetchPriority="high"
        className="relative z-10 max-h-[620px] w-[118%] max-w-[760px] scale-[1.05] object-contain"
        data-hero-depth="18"
      />
    </div>
  );
}
