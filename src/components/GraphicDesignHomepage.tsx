import type { Category } from "@/data/site";
import { Link } from "@/lib/router";

const DESIGN_TOOLS = [
  { name: "Adobe Photoshop", left: "50%", top: "9%", icon: "image" },
  { name: "Adobe Illustrator", left: "89%", top: "37.3%", icon: "pen" },
  { name: "Affinity", left: "74.1%", top: "83.2%", icon: "curve" },
  { name: "Figma", left: "25.9%", top: "83.2%", icon: "grid" },
  { name: "Canva", left: "11%", top: "37.3%", icon: "layout" },
] as const;

const DESIGN_SERVICES = [
  { title: "Logos", description: "A mark people recognise at a glance." },
  { title: "Brand identities", description: "Colour, type and rules that hold together everywhere." },
  { title: "Social posts", description: "Visuals made to stop the scroll." },
  { title: "Packaging", description: "Boxes and labels that stand out on the shelf." },
  { title: "Print", description: "Flyers, brochures and posters worth keeping." },
  { title: "Ads", description: "Creative built to get the click." },
] as const;

function ToolIcon({ kind }: { kind: (typeof DESIGN_TOOLS)[number]["icon"] }) {
  const commonProps = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (kind) {
    case "image":
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="9.5" r="1.8" />
          <path d="M4 18l6-5 4 3 3-3 4 4" />
        </svg>
      );
    case "pen":
      return (
        <svg {...commonProps}>
          <path d="M12 3l6 11-3 4H9l-3-4z" />
          <path d="M12 3v9" />
          <circle cx="12" cy="13.5" r="1.5" />
          <path d="M9 21h6" />
        </svg>
      );
    case "curve":
      return (
        <svg {...commonProps}>
          <path d="M4 18C6 6 18 6 20 18" />
          <path d="M5 9h14" />
          <rect x="2" y="17" width="4" height="4" />
          <rect x="18" y="17" width="4" height="4" />
          <circle cx="12" cy="9" r="2" />
        </svg>
      );
    case "grid":
      return (
        <svg {...commonProps}>
          <path d="M8 3v18M16 3v18M3 8h18M3 16h18" />
        </svg>
      );
    case "layout":
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="18" height="7" rx="1.5" />
          <rect x="3" y="14" width="8" height="7" rx="1.5" />
          <rect x="15" y="14" width="6" height="7" rx="1.5" />
        </svg>
      );
  }
}

export function GraphicDesignHomepage({ category }: { category: Category }) {
  return (
    <div className="graphic-design-home">
      <section className="graphic-design-home__hero overflow-hidden bg-ink text-white" aria-labelledby="graphic-design-home-title">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 pt-24 text-sm text-aqua/70 sm:pt-28">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <span aria-hidden="true" className="text-white/35">/</span>
            <Link to="/services" className="transition-colors hover:text-white">Services</Link>
            <span aria-hidden="true" className="text-white/35">/</span>
            <span className="text-volt">{category.name}</span>
          </nav>

          <header className="flex flex-wrap items-center gap-12 py-14 pb-20 sm:py-16 sm:pb-24">
            <div className="min-w-0 flex-[1_1_460px]">
              <h1 id="graphic-design-home-title" className="max-w-[720px] font-display text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
                Design that makes your brand impossible to ignore.
              </h1>
              <p className="mt-7 max-w-[520px] text-lg leading-[1.65] text-aqua/75">
                {category.description}
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-volt px-7 font-semibold text-ink transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
                >
                  Start a project
                </Link>
                <a
                  href="#graphic-design-offerings"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/20 px-7 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
                >
                  See what we design
                </a>
              </div>
            </div>

            <div
              className="graphic-design-orbit"
              role="img"
              aria-label="Tools we use: Adobe Photoshop, Adobe Illustrator, Affinity, Figma and Canva"
            >
              <span className="graphic-design-orbit__outline" />
              <span className="graphic-design-orbit__inner" />
              <div className="graphic-design-orbit__track" aria-hidden="true">
                {DESIGN_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="graphic-design-orbit__position"
                    style={{ left: tool.left, top: tool.top }}
                  >
                    <div className="graphic-design-orbit__tile">
                      <ToolIcon kind={tool.icon} />
                      <span>{tool.name}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="graphic-design-orbit__core font-display text-[clamp(1.125rem,2.4vw,1.875rem)] font-bold" aria-hidden="true">ZERVV</div>
            </div>
          </header>
        </div>
      </section>

      <section id="graphic-design-offerings" className="graphic-design-home__offerings bg-deep py-6 pb-20 text-white sm:py-8 sm:pb-28" aria-labelledby="graphic-design-offerings-title">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 id="graphic-design-offerings-title" className="font-display text-4xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[2.75rem]">
            What we design
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGN_SERVICES.map((service) => (
              <article key={service.title} className="border-t border-white/15 py-6">
                <h3 className="font-display text-2xl font-semibold leading-tight text-white sm:text-[1.625rem]">
                  {service.title}
                </h3>
                <p className="mt-2 leading-relaxed text-aqua/75">{service.description}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section className="border-t border-ink/10 bg-white py-16 text-ink sm:py-20" aria-labelledby="graphic-design-why-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 id="graphic-design-why-heading" className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
            Why graphic design matters
          </h2>
          <p className="mt-5 max-w-5xl text-lg leading-relaxed text-deep/75">{category.why}</p>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white py-16 text-ink sm:py-20" aria-labelledby="graphic-design-approach-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 id="graphic-design-approach-heading" className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
            How we get there
          </h2>
          <ul className="mt-6 max-w-5xl space-y-4">
            {category.offerings?.map((offering) => (
              <li key={offering.title} className="flex items-start gap-3 text-lg leading-relaxed text-deep/80">
                <span className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-volt" aria-hidden="true" />
                <span><strong className="font-semibold text-ink">{offering.title}:</strong> {offering.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
}
