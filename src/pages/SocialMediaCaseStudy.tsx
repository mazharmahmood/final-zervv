import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { CTASection } from "@/components/Sections";
import { Eyebrow, SectionHeading } from "@/components/ui";
import type { SocialMediaCaseStudy } from "@/data/SocialMediaportfolio";

export default function SocialMediaCaseStudy({ project }: { project: SocialMediaCaseStudy }) {
  useSeo(`${project.client} — Social Media Work`, project.summary);

  return (
    <>
      <section className="grain relative overflow-hidden bg-deep pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
        <div className="grid-lines absolute inset-0" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to="/services/social-media-management" className="ulink hover:text-white">Social Media Management</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{project.client}</span>
          </nav>
          <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <Eyebrow light>{project.industry}</Eyebrow>
              <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{project.client}</h1>
              <p className="mt-7 max-w-2xl text-lg text-aqua/75 sm:text-xl">{project.summary}</p>
            </div>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#0d1b1e] shadow-2xl" data-img-reveal="up">
              <img
                src={project.image}
                alt=""
                className="absolute inset-0 h-full w-full object-contain opacity-100 transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-0 group-focus-visible:opacity-0"
              />
              <img
                src={project.hoverImage}
                alt=""
                className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-10">
          <Eyebrow>About the work</Eyebrow>
          <div>
            <p className="font-display text-[1.75rem] leading-[1.3] text-ink sm:text-[2.4rem]">{project.overview}</p>
            <div className="mt-12">
              <SectionHeading eyebrow="Project focus" title="What the *showcase includes.*" />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {project.deliverables.map((item, index) => (
                  <li key={item} className="flex items-center gap-4 rounded-[18px] bg-mint px-5 py-4">
                    <span className="font-label text-xs text-deep/40">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/services/social-media-management" className="mt-10 inline-flex text-sm font-medium text-deep hover:text-volt">
              ← Back to Social Media Management
            </Link>
          </div>
        </div>
      </section>

      <CTASection title={"Want a social presence\nlike *this?*"} />
    </>
  );
}