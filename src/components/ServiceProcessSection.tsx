import { PROCESS } from "@/data/site";
import { SectionHeading } from "@/components/ui";

export function ServiceProcessSection() {
  return (
    <section className="relative overflow-hidden bg-deep py-24 text-white sm:py-32">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <SectionHeading light eyebrow="" title="Your path to *results.*" />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {PROCESS.map((step) => (
            <article key={step.n} className="group rounded-[28px] border border-white/10 bg-ink/40 p-8 transition-colors duration-500 hover:border-volt/50 hover:bg-ink">
              <span className="font-label text-4xl text-volt">{step.n}</span>
              <h3 className="mt-10 text-2xl">{step.title}</h3>
              <p className="mt-3 text-aqua/65">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
