import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/router";
import { getLenis } from "@/lib/scroll";
import { CATEGORIES, CONTACT, INDUSTRIES, categoryPageSlug } from "@/data/site";
import { Marquee } from "./ui";

export function Footer() {
  const toTop = () => {
    const l = getLenis();
    if (l) l.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cols = [
    { title: "Services", links: CATEGORIES.map((c) => ({ label: c.name, to: `/services/${categoryPageSlug(c.key)}` })) },
    { title: "Industries", links: INDUSTRIES.slice(0, 6).map((i) => ({ label: i.name, to: `/industries/${i.slug}` })) },
    {
      title: "Company",
      links: [
        { label: "About Us", to: "/about" },
        { label: "Our Work", to: "/work" },
        { label: "Our Process", to: "/about?s=process" },
        { label: "FAQs", to: "/contact?s=faq" },
        { label: "Contact", to: "/contact" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-mint text-ink">
      <div className="border-b border-white/10 bg-deep py-6">
        <Marquee
          items={["Strategy", "Performance", "Creative", "AI & Automation", "Support", "Growth"]}
          className="font-display text-3xl text-white sm:text-5xl"
          speed={45}
          showEmblem={false}
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="mt-6 max-w-sm text-black/70">
              Creative thinking, digital strategy, and intelligent solutions to move your business forward.
            </p>
            <div className="mt-8 space-y-2">
              <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-2 font-display text-2xl text-black hover:text-deep sm:text-3xl">
                {CONTACT.email} <ArrowUpRight size={22} className="transition-transform duration-500 group-hover:rotate-45" />
              </a>
              <a href={CONTACT.phoneHref} className="ulink inline-block text-black/70 hover:text-deep">
                {CONTACT.phone}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="eyebrow text-[0.62rem] text-black">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="ulink text-[0.95rem] text-black/70 transition-colors hover:text-deep">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-ink/10 pt-8 text-sm text-black/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ZERVV. Where service meets perfection.</p>
          <button type="button" onClick={toTop} className="group flex items-center gap-3 text-black/70 hover:text-deep">
            Back to top
            <span className="grid h-10 w-10 place-items-center rounded-full bg-volt text-ink transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp size={16} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}