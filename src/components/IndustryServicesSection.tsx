import { useState } from "react";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";

type IndustryService = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export function IndustryServicesSection({
  industry,
  services,
}: {
  industry: { slug: string };
  services: IndustryService[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-mint py-16 sm:py-20" aria-labelledby={`${industry.slug}-services-heading`}>
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <h2
          id={`${industry.slug}-services-heading`}
          className="mb-9 max-w-3xl font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] text-ink sm:mb-12"
        >
          The right services for your next stage.
        </h2>

        <ul className="border-t border-deep/15">
          {services.map((service, index) => {
            const isActive = index === activeIndex;
            const panelId = `${industry.slug}-service-${service.slug}`;

            return (
              <li
                key={service.slug}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveIndex(index);
                }}
                className={cn(
                  "group relative isolate flex min-h-[92px] flex-col justify-center overflow-hidden border-b border-deep/15 px-5 py-5 text-ink transition-[min-height,color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:px-8 sm:py-7",
                  isActive && "min-h-[290px] justify-end text-white sm:min-h-[320px]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 -z-10 scale-[1.05] opacity-0 transition-[opacity,transform] duration-500",
                    isActive && "scale-100 opacity-100",
                  )}
                  style={{
                    backgroundImage: `linear-gradient(90deg, rgba(6, 30, 36, 0.95) 0%, rgba(6, 30, 36, 0.7) 55%, rgba(6, 30, 36, 0.4) 100%), url("${service.image}")`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "w-full border-0 bg-transparent p-0 text-left font-display text-[clamp(1.65rem,3.2vw,2.6rem)] leading-[1.15] transition-colors",
                    isActive ? "text-white" : "text-ink",
                  )}
                >
                  {service.name}
                </button>
                <div
                  id={panelId}
                  className={cn(
                    "grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,visibility] duration-500",
                    isActive ? "visible grid-rows-[1fr] opacity-100" : "invisible",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="mb-5 mt-3 max-w-[30em] text-base leading-relaxed text-white sm:text-lg">
                      {service.tagline}
                    </p>
                    <Link
                      to={`/services/${service.slug}`}
                      className="mb-1 inline-flex rounded-full bg-volt px-5 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
                    >
                      Explore {service.name}
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
