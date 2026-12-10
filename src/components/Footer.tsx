import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "@/lib/router";
import { getLenis } from "@/lib/scroll";
import { CATEGORIES, CONTACT, INDUSTRIES, categoryPageSlug } from "@/data/site";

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
        { label: "Our Process", to: "/about?s=process" },
        { label: "Blog", to: "/blog" },
        { label: "Careers", to: "/careers" },
        { label: "FAQs", to: "/contact?s=faq" },
        { label: "Contact", to: "/contact" },
      ],
    },
  ];

  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/zervv-official",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
          <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.2v6.6h-3.5v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.9H9V9Z" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/zervvofficial",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/zervvofficial/",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: "Pinterest",
      href: "https://www.pinterest.com/zervvofficial/",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.65 19.31c-.02-.78 0-1.72.2-2.57l1.43-6.08s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.03 0 1.52.77 1.52 1.69 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.25 3.78-5.5 0-2.88-2.07-4.89-5.02-4.89-3.42 0-5.42 2.56-5.42 5.21 0 1.03.4 2.14.89 2.74.1.12.11.23.08.35l-.33 1.36c-.05.22-.17.27-.4.16-1.5-.7-2.44-2.89-2.44-4.65 0-3.79 2.75-7.26 7.93-7.26 4.16 0 7.4 2.97 7.4 6.93 0 4.13-2.61 7.46-6.23 7.46-1.21 0-2.36-.63-2.75-1.38l-.75 2.85c-.27 1.04-1 2.35-1.49 3.15A10 10 0 1 0 12 2Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-mint text-ink">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 text-left sm:px-8 sm:pb-10 sm:pt-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_1.7fr] lg:gap-16">
          <div>
            <p className="max-w-[360px] text-base leading-relaxed text-deep/75 sm:text-lg">
              Creative thinking, digital strategy, and intelligent solutions to move your business forward.
            </p>
            <div className="mt-8 space-y-3">
              <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-2 font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-none text-ink hover:text-deep">
                {CONTACT.email} <ArrowUpRight size={22} className="transition-transform duration-500 group-hover:rotate-45" />
              </a>
              <a href={CONTACT.phoneHref} className="ulink inline-block text-base text-deep/75 hover:text-deep">
                {CONTACT.phone}
              </a>
              <p className="flex items-center gap-2 text-sm text-deep/75">
                <MapPin size={16} aria-hidden="true" />
                <span>Sabzazar Colony Multan, Pakistan</span>
              </p>
            </div>
            <div className="mt-8">
              <p className="eyebrow text-[0.62rem] text-ink">Follow us</p>
              <div className="mt-4 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ZERVV on ${social.label}`}
                    className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-mint text-deep/80 transition-colors hover:border-volt hover:bg-volt hover:text-ink"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title} className={c.title === "Company" ? "col-span-2 sm:col-span-1" : ""}>
                <p className="eyebrow text-[0.68rem] tracking-[0.2em] text-ink">{c.title}</p>
                <ul className={c.title === "Company" ? "mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:block sm:space-y-4" : "mt-6 space-y-4"}>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="ulink text-[0.95rem] leading-relaxed text-deep/75 transition-colors hover:text-deep">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-ink/20 pt-7 text-sm text-deep/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ZERVV. Where service meets perfection.</p>
          <button type="button" onClick={toTop} className="group flex items-center gap-3 text-deep/75 hover:text-deep">
            Back to top
            <span className="grid h-12 w-12 place-items-center rounded-full bg-volt text-ink transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp size={18} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}