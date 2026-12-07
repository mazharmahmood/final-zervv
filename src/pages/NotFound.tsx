import { useSeo } from "@/lib/seo";
import { Button, SplitText } from "@/components/ui";
import { LOGO } from "@/components/Logo";

export default function NotFound() {
  useSeo("Page not found", "The page you're looking for doesn't exist.");
  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-deep text-white">
      <div className="grid-lines absolute inset-0" />
      <img src={LOGO.emblem} alt="" className="floaty absolute right-[8%] top-1/2 hidden h-72 w-auto -translate-y-1/2 opacity-80 lg:block" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <p className="font-label text-volt">404</p>
        <h1 className="mt-4 text-5xl leading-[1.04] sm:text-7xl" data-hero>
          <SplitText text={"Lost in\n*growth.*"} />
        </h1>
        <p className="mt-6 max-w-md text-lg text-aqua/70" data-hero-fade>This page doesn't exist — but your next big result might.</p>
        <div className="mt-10" data-hero-fade data-delay="0.9">
          <Button to="/">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
