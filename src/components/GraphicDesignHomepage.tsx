import type { Category } from "@/data/site";
import affinityLogo from "@/assets/graphic-design-affinity.png";
import virtualzLogoImage from "@/assets/Projects/the-virtualz-logo.jpg";
import brandIdentityImage from "@/assets/Projects/suaad-fitbiz-brand-identity.jpg";
import socialDesignImage from "@/assets/graphic-design/02-greenhouse-creative-social-grid.webp";
import packagingDesignImage from "@/assets/Projects/bestie-bites-packaging-portfolio.png";
import printDesignImage from "@/assets/graphic-design/15-smffc-flag-football-flyer.webp";
import adDesignImage from "@/assets/graphic-design/13-clydebank-vehicle-hire-poster.webp";
import { Link } from "@/lib/router";
import { Button } from "@/components/ui";

const DESIGN_TOOLS = [
  { name: "Adobe Photoshop", left: "50%", top: "9%", logo: "photoshop" },
  { name: "Adobe Illustrator", left: "89%", top: "37.3%", logo: "illustrator" },
  { name: "Affinity", left: "74.1%", top: "83.2%", logo: "affinity" },
  { name: "Figma", left: "25.9%", top: "83.2%", logo: "figma" },
  { name: "Canva", left: "11%", top: "37.3%", logo: "canva" },
] as const;

const DESIGN_SERVICES = [
  { title: "Logos", description: "A mark people recognise at a glance.", image: virtualzLogoImage },
  { title: "Brand identities", description: "Colour, type and rules that hold together everywhere.", image: brandIdentityImage },
  { title: "Social posts", description: "Visuals made to stop the scroll.", image: socialDesignImage },
  { title: "Packaging", description: "Boxes and labels that stand out on the shelf.", image: packagingDesignImage },
  { title: "Print", description: "Flyers, brochures and posters worth keeping.", image: printDesignImage },
  { title: "Ads", description: "Creative built to get the click.", image: adDesignImage },
] as const;

function ToolLogo({ kind }: { kind: (typeof DESIGN_TOOLS)[number]["logo"] }) {
  switch (kind) {
    case "photoshop":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="1" y="1" width="46" height="46" rx="10" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
          <text x="24" y="31" textAnchor="middle" fontFamily="Space Grotesk,sans-serif" fontWeight="600" fontSize="23" fill="#31A8FF">Ps</text>
        </svg>
      );
    case "illustrator":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="1" y="1" width="46" height="46" rx="10" fill="#330000" stroke="#FF9A00" strokeWidth="1.5" />
          <text x="24" y="31" textAnchor="middle" fontFamily="Space Grotesk,sans-serif" fontWeight="600" fontSize="23" fill="#FF9A00">Ai</text>
        </svg>
      );
    case "affinity":
      return (
        <img src={affinityLogo} width="46" height="46" alt="" aria-hidden="true" />
      );
    case "figma":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <g transform="translate(8.8 1.2) scale(.8)">
            <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
            <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
          </g>
        </svg>
      );
    case "canva":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="graphic-design-canva-gradient" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#00C4CC" />
              <stop offset="1" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="23" fill="url(#graphic-design-canva-gradient)" />
          <path d="M31.5 18.5A10 10 0 1 0 31.5 29.5" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function GraphicDesignHomepage({ category }: { category: Category }) {
  return (
    <div className="graphic-design-home">
      <section className="graphic-design-home__hero grain relative isolate min-h-[100svh] overflow-hidden bg-ink pt-[76px] text-white" aria-labelledby="graphic-design-home-title">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-36 -top-32 h-[620px] w-[620px] rounded-full bg-volt/[0.08] blur-[160px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-76px)] w-full max-w-[1440px] flex-col justify-center px-5 py-10 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <span aria-hidden="true" className="text-white/35">/</span>
            <Link to="/services" className="transition-colors hover:text-white">Services</Link>
            <span aria-hidden="true" className="text-white/35">/</span>
            <span className="text-volt">{category.name}</span>
          </nav>

          <header className="flex flex-wrap items-center gap-10 py-4 sm:py-6 lg:gap-12">
            <div className="min-w-0 flex-[1_1_460px]">
              <h1 id="graphic-design-home-title" className="max-w-[720px] font-display text-[clamp(2.75rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
                Design that makes your brand impossible to ignore.
              </h1>
              <p className="mt-7 max-w-[520px] text-[20px] leading-[1.65] text-aqua/75">
                {category.description}
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-volt px-7 font-semibold text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
                >
                  Start a project
                </Link>
                <Button to="/contact" variant="ghost">Get in touch</Button>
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
                      <ToolLogo kind={tool.logo} />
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

      <section id="graphic-design-offerings" className="graphic-design-home__offerings bg-white py-16 text-ink sm:py-20" aria-labelledby="graphic-design-offerings-title">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 id="graphic-design-offerings-title" className="font-display text-4xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[2.75rem]">
            What we design
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGN_SERVICES.map((service) => (
              <article key={service.title} className="group overflow-hidden rounded-[24px] border border-ink/10 bg-mint/50 shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none">
                <div className="aspect-[16/10] overflow-hidden">
                  {"images" in service ? (
                    <div className="grid h-full grid-rows-[minmax(0,3fr)_minmax(0,2fr)]">
                      <div className="grid min-h-0 grid-cols-2">
                        {service.images.slice(0, 2).map((image, index) => (
                          <img
                            key={image}
                            src={image}
                            alt={`${service.title} design example ${index + 1}`}
                            className="h-full min-h-0 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                            loading="lazy"
                          />
                        ))}
                      </div>
                      <img
                        src={service.images[2]}
                        alt={`${service.title} design example 3`}
                        className="h-full min-h-0 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <img
                      src={service.image}
                      alt={`${service.title} design example`}
                      className={`h-full w-full ${service.title === "Print" ? "bg-[#0b2340] object-contain transition-[filter] duration-700 group-hover:brightness-110 motion-reduce:transition-none" : "object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"}`}
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-[1.625rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-deep/75">{service.description}</p>
                </div>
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
          <p className="mt-5 max-w-5xl text-base leading-relaxed text-deep/75">{category.why}</p>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white py-16 text-ink sm:py-20" aria-labelledby="graphic-design-approach-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 id="graphic-design-approach-heading" className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
            How we get there
          </h2>
          <ul className="mt-6 max-w-5xl space-y-4">
            {category.offerings?.map((offering) => (
              <li key={offering.title} className="flex items-start gap-3 text-base leading-relaxed text-deep/80">
                <span className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-volt" aria-hidden="true" />
                <span><strong className="mr-1 inline-block font-sans text-[26px] font-semibold leading-tight text-ink">{offering.title}:</strong> {offering.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
}
