import { TEAM } from "@/data/site";
import { Button } from "@/components/ui";

export function PaidMediaConsultationCTA() {
  return (
    <section className="relative bg-aqua px-4 py-8 sm:px-6 sm:py-12 lg:px-8" aria-labelledby="paid-media-consultation-title">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[22px] bg-ink px-5 py-16 text-center text-white shadow-[0_24px_70px_-35px_rgba(9,34,40,0.75)] sm:rounded-[28px] sm:px-8 sm:py-20 lg:min-h-[420px] lg:py-24">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-[8%] -top-[34%] h-[150%] w-[16%] -rotate-[18deg] bg-deep/90" />
          <div className="absolute left-[8%] -top-[40%] h-[145%] w-[12%] rotate-[12deg] bg-volt/20" />
          <div className="absolute right-[3%] -top-[38%] h-[150%] w-[15%] -rotate-[14deg] bg-deep/85" />
          <div className="absolute -bottom-[48%] right-[16%] h-[130%] w-[11%] rotate-[18deg] bg-volt/15" />
          <div className="absolute -bottom-[44%] left-[17%] h-[120%] w-[9%] -rotate-[16deg] bg-deep/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(223,242,245,0.12),transparent_58%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-7 flex justify-center -space-x-2" aria-hidden="true">
            {TEAM.slice(0, 3).map((member) => (
            <img
              key={member.name}
              src={member.photo}
              alt=""
              className="h-11 w-11 rounded-full border-2 border-ink object-cover object-top sm:h-14 sm:w-14"
              loading="lazy"
            />
            ))}
          </div>
          <h2 id="paid-media-consultation-title" className="text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.12] tracking-[-0.03em]">
            Get your free initial consultation
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            During the initial consultation, we challenge your approach to determine whether ZERVV can be a valuable partner for your growth.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="light">Free Strategy Call</Button>
            <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
