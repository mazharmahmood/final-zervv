import { TEAM } from "@/data/site";
import { Button } from "@/components/ui";

export function PaidMediaConsultationCTA() {
  return (
    <section
      className="grain relative isolate overflow-hidden bg-ink px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10"
      aria-labelledby="paid-media-consultation-title"
    >
      <div className="grid-lines absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-volt/10 blur-[150px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-[-18rem] h-[560px] w-[560px] rounded-full bg-[#0f6c4a]/20 blur-[130px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center -space-x-3" aria-hidden="true">
          {TEAM.slice(0, 3).map((member) => (
            <img
              key={member.name}
              src={member.photo}
              alt=""
              className="h-12 w-12 rounded-full border-2 border-ink object-cover object-top sm:h-14 sm:w-14"
              loading="lazy"
            />
          ))}
        </div>
        <h2 id="paid-media-consultation-title" className="text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.12] tracking-[-0.03em]">
          Get your free initial consultation
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-aqua/75 sm:text-lg">
          During your free strategy call, we&apos;ll challenge your current approach and explore whether ZERVV is the right partner to grow your business.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/contact" variant="volt">Free Strategy Call</Button>
          <Button to="/contact" variant="ghost">Get in touch</Button>
        </div>
      </div>
    </section>
  );
}
