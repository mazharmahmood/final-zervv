import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Minus, Plus, X } from "lucide-react";
import { Link, useNav } from "@/lib/router";
import { lockScroll } from "@/lib/scroll";
import { CATEGORIES, CONTACT, INDUSTRIES, categoryPageSlug, platformSlug, type CategoryKey } from "@/data/site";
import { CATEGORY_ICONS, INDUSTRY_ICONS, SERVICE_ICONS } from "./icons";
import { Logo, LOGO } from "./Logo";
import { Button } from "./ui";
import { cn } from "@/utils/cn";

type MenuKey = "services" | "industries" | "expertise" | "company";
type NavItem = { label: string; to: string; menu?: MenuKey };

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services", menu: "services" },
  { label: "Industries", to: "/industries", menu: "industries" },
  { label: "Expertise", to: "/services", menu: "expertise" },
  { label: "Our Work", to: "/work" },
  { label: "Company", to: "/about", menu: "company" },
  { label: "Contact", to: "/contact" },
];

const COMPANY = [
  { label: "About ZERVV", to: "/about", text: "Who we are and how we think" },
  { label: "Our Process", to: "/about?s=process", text: "From strategy call to scale" },
  { label: "Why ZERVV", to: "/about?s=why", text: "What makes us different" },
  { label: "Our Work", to: "/work", text: "Selected project showcases" },
  { label: "FAQs", to: "/contact?s=faq", text: "Answers to common questions" },
  { label: "Contact", to: "/contact", text: "Start a conversation" },
];

export function Navbar() {
  const { route } = useNav();
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [route.path, route.query.toString()]);

  const firstLock = useRef(true);
  useEffect(() => {
    if (firstLock.current) {
      firstLock.current = false;
      return;
    }
    lockScroll(mobile);
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (k: MenuKey | null) => {
    window.clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const isActive = (item: NavItem) =>
    item.to === "/" ? route.path === "/" : route.path.startsWith(item.to) && (item.menu !== "expertise");

  const solid = scrolled || open !== null;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          solid ? "border-b border-white/10 bg-deep/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
        )}
        onMouseLeave={leave}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <Link to="/" aria-label="ZERVV home" className="shrink-0" onMouseEnter={() => enter(null)}>
            <Logo variant="full" className="h-7 w-auto sm:h-8" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {NAV.map((item) => (
                <li key={item.label} onMouseEnter={() => enter(item.menu ?? null)}>
                  {item.menu ? (
                    <button
                      type="button"
                      aria-expanded={open === item.menu}
                      aria-haspopup="true"
                      onClick={() => setOpen(open === item.menu ? null : item.menu!)}
                      onFocus={() => enter(item.menu!)}
                      className={cn(
                        "group flex items-center gap-1 rounded-full px-3 py-2 text-[0.92rem] font-medium transition-colors xl:px-4",
                        open === item.menu || isActive(item) ? "text-volt" : "text-white/85 hover:text-white",
                      )}
                    >
                      {item.label}
                      <ChevronDown size={15} className={cn("transition-transform duration-500", open === item.menu && "rotate-180")} />
                    </button>
                  ) : (
                    <Link
                      to={item.to}
                      className={cn(
                        "relative block rounded-full px-3 py-2 text-[0.92rem] font-medium transition-colors xl:px-4",
                        isActive(item) ? "text-volt" : "text-white/85 hover:text-white",
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3" onMouseEnter={() => enter(null)}>
            <Button to="/contact" variant="volt" className="hidden py-2.5 pl-5 text-sm sm:inline-flex lg:hidden xl:inline-flex">
              Book a Consultation
            </Button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-[2px] w-5 bg-white" />
                <span className="block h-[2px] w-3.5 self-end bg-volt" />
              </span>
            </button>
          </div>
        </div>

        {/* ===== Mega menus ===== */}
        <div className="absolute inset-x-0 top-full hidden px-5 pt-2 lg:block lg:px-10" onMouseEnter={() => enter(open)}>
          <ServicesMenu open={open === "services"} />
          <IndustriesMenu open={open === "industries"} />
          <ExpertiseMenu open={open === "expertise"} />
          <CompanyMenu open={open === "company"} />
        </div>
      </header>

      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
    </>
  );
}

/* ------------------------------------------------------------ */
function Panel({ open, children, className }: { open: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn("dd-panel absolute left-1/2 top-2 w-[calc(100%-5rem)] max-w-6xl -translate-x-1/2", className)}
      data-open={open}
      aria-hidden={!open}
    >
      <div className="overflow-hidden rounded-[28px] bg-white text-ink shadow-[0_40px_120px_-20px_rgba(9,34,40,0.55)] ring-1 ring-ink/5">{children}</div>
    </div>
  );
}

function ColHead({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-4 px-3 text-[0.6rem] text-deep/50">{children}</p>;
}

function ServicesMenu({ open }: { open: boolean }) {
  const [cat, setCat] = useState<CategoryKey>("performance");
  const active = CATEGORIES.find((c) => c.key === cat)!;
  return (
    <Panel open={open}>
      <div className="grid grid-cols-[1.05fr_1.35fr_0.9fr_1.25fr]">
        <div className="border-r border-ink/8 p-6">
          <ColHead>What outcome do you need?</ColHead>
          <ul className="space-y-1">
            {CATEGORIES.map((c) => {
              const Icon = CATEGORY_ICONS[c.key];
              const on = c.key === cat;
              return (
                <li key={c.key}>
                  <Link
                    to={`/services/${categoryPageSlug(c.key)}`}
                    onMouseEnter={() => setCat(c.key)}
                    onFocus={() => setCat(c.key)}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-3 py-3 text-[0.95rem] font-medium transition-all duration-300",
                      on ? "bg-mint text-ink" : "text-deep/80 hover:bg-mint/60",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} className={on ? "text-deep" : "text-deep/50"} />
                      {c.name}
                    </span>
                    <ChevronRight size={16} className={cn("transition-transform duration-300", on ? "translate-x-0.5 text-deep" : "text-deep/30")} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border-r border-ink/8 p-6">
          <ColHead>How we get there</ColHead>
          <ul key={cat} className="space-y-1">
            {active.howTo.map((item, i) => {
              const Icon = CATEGORY_ICONS[cat];
              return (
                <li key={item.slug} className="animate-[fadeSlide_0.5s_cubic-bezier(0.16,1,0.3,1)_both]" style={{ animationDelay: `${i * 50}ms` }}>
                  <Link to={`/services/${item.slug}`} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-aqua/60">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mint text-deep transition-colors duration-300 group-hover:bg-deep group-hover:text-volt">
                      <Icon size={17} />
                    </span>
                    <span className="text-[0.95rem] font-medium text-ink">{item.name}</span>
                    <ArrowUpRight size={15} className="ml-auto -translate-x-1 text-deep opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border-r border-ink/8 p-6">
          <ColHead>Where we reach them</ColHead>
          <ul key={cat} className="space-y-1">
            {active.platforms.map((p, i) => (
              <li key={p} className="animate-[fadeSlide_0.5s_cubic-bezier(0.16,1,0.3,1)_both]" style={{ animationDelay: `${i * 50 + 80}ms` }}>
                <Link
                  to={`/platforms/${platformSlug(p)}`}
                  className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.95rem] text-deep/80 transition-colors hover:bg-mint/60 hover:text-ink"
                >
                  {p}
                  <ArrowUpRight size={14} className="-translate-x-1 text-deep/30 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-deep group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col bg-aqua p-6">
          <p className="font-display text-xl text-ink">{active.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-deep/75">{active.description}</p>
          <Link to={`/services/${categoryPageSlug(active.key)}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-deep hover:text-ink">
            <span className="ulink">Explore {active.short}</span> <ArrowRight size={15} />
          </Link>
          <div className="brand-img mt-5 h-28 overflow-hidden rounded-2xl">
            <img key={active.key} src={active.image} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="mt-auto pt-5">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-volt hover:text-ink">
              Talk to our team <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function IndustriesMenu({ open }: { open: boolean }) {
  const [hover, setHover] = useState(0);
  const ind = INDUSTRIES[hover];
  return (
    <Panel open={open}>
      <div className="grid grid-cols-[1fr_300px]">
        <div className="p-8">
          <Link to="/industries" className="group mb-6 inline-flex items-center gap-2 font-display text-2xl text-ink">
            Industries <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <ul className="grid grid-cols-3 gap-x-6 gap-y-1">
            {INDUSTRIES.map((i, idx) => {
              const Icon = INDUSTRY_ICONS[i.slug];
              return (
                <li key={i.slug}>
                  <Link
                    to={`/industries/${i.slug}`}
                    onMouseEnter={() => setHover(idx)}
                    onFocus={() => setHover(idx)}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-3 py-3.5 text-[0.98rem] transition-all duration-300",
                      hover === idx ? "bg-mint text-ink" : "text-deep/80 hover:text-ink",
                    )}
                  >
                    <Icon size={17} className={cn("transition-colors", hover === idx ? "text-deep" : "text-deep/40")} />
                    {i.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <Link to={`/industries/${ind.slug}`} className="group relative m-3 overflow-hidden rounded-[22px] bg-ink">
          <div className="brand-img absolute inset-0">
            <img key={ind.slug} src={ind.image} alt="" className="h-full w-full object-cover animate-[fadeIn_0.6s_ease_both]" loading="lazy" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="relative flex h-full min-h-[300px] flex-col justify-end p-6">
            <span className="eyebrow text-[0.58rem] text-volt">Industry</span>
            <p className="mt-2 font-display text-2xl text-white">{ind.name}</p>
            <p className="mt-1 text-sm text-aqua/80">{ind.tagline}</p>
          </div>
        </Link>
      </div>
    </Panel>
  );
}

function ExpertiseMenu({ open }: { open: boolean }) {
  return (
    <Panel open={open}>
      <div className="grid grid-cols-4 gap-3 p-3">
        {CATEGORIES.map((c, i) => {
          const Icon = CATEGORY_ICONS[c.key];
          return (
            <Link
              key={c.key}
              to={`/services/${categoryPageSlug(c.key)}`}
              className={cn(
                "group relative flex min-h-[190px] flex-col overflow-hidden rounded-[22px] p-6 transition-colors duration-500 hover:bg-deep",
                ["bg-mint", "bg-aqua", "bg-lavender", "bg-mint"][i],
              )}
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-deep transition-colors duration-500 group-hover:bg-volt group-hover:text-ink">
                <Icon size={21} />
              </span>
              <p className="mt-auto font-display text-xl leading-tight text-ink transition-colors group-hover:text-white">{c.name}</p>
              <ArrowUpRight className="absolute right-5 top-5 text-deep/30 transition-all duration-500 group-hover:rotate-45 group-hover:text-volt" size={22} />
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}

function CompanyMenu({ open }: { open: boolean }) {
  return (
    <Panel open={open} className="max-w-4xl">
      <div className="grid grid-cols-[1.4fr_1fr]">
        <ul className="grid grid-cols-2 gap-1 p-6">
          {COMPANY.map((c) => (
            <li key={c.label}>
              <Link to={c.to} className="group block rounded-xl px-4 py-3.5 transition-colors hover:bg-mint">
                <span className="flex items-center gap-2 font-medium text-ink">
                  {c.label}
                  <ArrowRight size={14} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </span>

              </Link>
            </li>
          ))}
        </ul>
        <div className="relative m-3 flex flex-col justify-between overflow-hidden rounded-[22px] bg-deep p-6 text-white">
          <div className="grid-lines absolute inset-0 opacity-60" />
          <img src={LOGO.emblem} alt="" className="absolute -bottom-6 -right-6 h-32 w-auto opacity-15" />
          <div className="relative">
            <span className="eyebrow text-[0.58rem] text-volt">Free strategy call</span>
            <p className="mt-3 font-display text-2xl leading-tight">Let's grow together.</p>
          </div>
          <Link to="/contact" className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-volt px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-white">
            Book a call <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------ */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [acc, setAcc] = useState<string | null>(null);
  const items: { label: string; to: string; sub?: { label: string; to: string }[] }[] = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services", sub: CATEGORIES.map((c) => ({ label: c.name, to: `/services/${categoryPageSlug(c.key)}` })) },
    { label: "Industries", to: "/industries", sub: INDUSTRIES.map((i) => ({ label: i.name, to: `/industries/${i.slug}` })) },
    { label: "Our Work", to: "/work" },
    { label: "Company", to: "/about", sub: COMPANY.map((c) => ({ label: c.label, to: c.to })) },
    { label: "Contact", to: "/contact" },
  ];
  return (
    <div
      className={cn(
        "fixed inset-0 z-[120] flex flex-col bg-deep text-white transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden",
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
      )}
      aria-hidden={!open}
      inert={!open}
      role="dialog"
      aria-label="Mobile navigation"
    >
      <div className="grid-lines absolute inset-0" />
      <div className="relative flex h-[76px] items-center justify-between px-5 sm:px-8">
        <Logo variant="full" className="h-7 w-auto" />
        <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full bg-volt text-ink">
          <X size={20} />
        </button>
      </div>
      <nav className="relative flex-1 overflow-y-auto px-5 pb-8 pt-6 sm:px-8" aria-label="Mobile">
        <ul>
          {items.map((it, i) => (
            <li
              key={it.label}
              className={cn("border-b border-white/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]", open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0")}
              style={{ transitionDelay: open ? `${250 + i * 60}ms` : "0ms" }}
            >
              <div className="flex items-center justify-between">
                <Link to={it.to} className="flex items-baseline gap-3 py-4 font-display text-4xl">
                  <span className="font-label text-xs text-volt">0{i + 1}</span>
                  {it.label}
                </Link>
                {it.sub && (
                  <button type="button" aria-label={`Toggle ${it.label}`} aria-expanded={acc === it.label} onClick={() => setAcc(acc === it.label ? null : it.label)} className="grid h-10 w-10 place-items-center rounded-full border border-white/20">
                    {acc === it.label ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                )}
              </div>
              {it.sub && (
                <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]", acc === it.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <ul className="overflow-hidden">
                    {it.sub.map((s) => (
                      <li key={s.label}>
                        <Link to={s.to} className="flex items-center gap-2 py-2 pl-8 text-aqua/80 hover:text-volt">
                          <ChevronRight size={14} /> {s.label}
                        </Link>
                      </li>
                    ))}
                    <li className="h-4" />
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className={cn("mt-10 space-y-6 transition-all delay-700 duration-700", open ? "opacity-100" : "opacity-0")}>
          <Button to="/contact" variant="volt" className="w-full justify-between pl-6">Book a Consultation</Button>
          <div className="flex flex-col gap-1 text-aqua/70">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-volt">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="hover:text-volt">{CONTACT.phone}</a>
          </div>
        </div>
      </nav>
    </div>
  );
}