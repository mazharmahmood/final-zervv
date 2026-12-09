import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "@/lib/router";
import { getLenis } from "@/lib/scroll";
import { CATEGORIES, CONTACT, INDUSTRIES, categoryPageSlug } from "@/data/site";
import lottleJaxonAvatar from "@/assets/reviews/lottle-jaxon.png";
import odigetech95Avatar from "@/assets/reviews/odigetech95.png";
import ericaBurtonAvatar from "@/assets/reviews/ericaburton100.png";
import nlnayoonAvatar from "@/assets/reviews/nlnayoon.png";
import socialStylistAvatar from "@/assets/reviews/social-stylist.png";

export function Footer() {
  const [reviewOffset, setReviewOffset] = useState(0);
  const [reviewTrackTransition, setReviewTrackTransition] = useState(true);
  const [reviewsVisible, setReviewsVisible] = useState(false);
  const reviewViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = reviewViewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(([entry]) => setReviewsVisible(entry.isIntersecting));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!reviewsVisible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setReviewOffset((current) => (current < reviewSlides.length ? current + 1 : current));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reviewsVisible]);

  const resetReviewTrack = () => {
    if (reviewOffset !== reviewSlides.length) return;
    setReviewTrackTransition(false);
    setReviewOffset(0);
    window.requestAnimationFrame(() => setReviewTrackTransition(true));
  };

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

  const reviews = [
    {
      name: "lottle_Jaxon",
      country: "🇮🇪 Ireland",
      status: "Ongoing collaboration",
      date: "2 weeks ago",
      image: lottleJaxonAvatar,
      text: "Great experience working with Zervv! They understood the project scope right away, accurately matched our target industry and decision-maker criteria, and delivered clean, well-organized lead generation results on time. Their communication was responsive throughout, making the whole process smooth from start to finish. Would definitely work with them again!",
    },
    {
      name: "odigetech95",
      country: "🇺🇸 United States",
      date: "2 months ago",
      image: odigetech95Avatar,
      text: "Great experience working with Zervv. He set up and launched the cold email campaign, provided clear performance reports, and has been very responsive throughout the process. He is continuing to monitor the campaign and follow-up sequence through completion. Communication has been professional and consistent. Looking forward to seeing the final campaign results.",
    },
    {
      name: "ericaburton100",
      country: "🇺🇸 United States",
      date: "2 months ago",
      image: ericaBurtonAvatar,
      text: "The Zervv team has been a great asset to my business. They are professional and willing to do what it takes to get my tasks completed. I can appreciate there is always a specialized team member to address any issues related to my business.",
    },
    {
      name: "nlnayoon",
      country: "🇨🇭 Switzerland",
      date: "4 months ago",
      image: nlnayoonAvatar,
      text: "thank you!",
    },
    {
      name: "social_stylist",
      country: "🇺🇸 United States",
      date: "4 months ago",
      image: socialStylistAvatar,
      text: "Very professional!",
    },
  ];
  const reviewSlides = reviews.map((review, index) => [review, reviews[(index + 1) % reviews.length]]);
  const reviewTrackSlides = [...reviewSlides, reviewSlides[0]];
  const reviewSlideWidth = 100 / reviewTrackSlides.length;

  return (
    <footer className="relative overflow-hidden bg-mint text-ink">
      <section className="relative overflow-hidden border-b border-white/10 bg-deep py-3 sm:py-4" aria-labelledby="footer-reviews-heading">
        <h2 id="footer-reviews-heading" className="sr-only">Client reviews</h2>
        <div ref={reviewViewportRef} className="footer-review-viewport">
          <div
            className="footer-review-track"
            style={{
              transform: `translateX(-${reviewOffset * reviewSlideWidth}%)`,
              transition: reviewTrackTransition ? undefined : "none",
              width: `${reviewTrackSlides.length * 100}%`,
            }}
            onTransitionEnd={resetReviewTrack}
          >
            {reviewTrackSlides.map((slide, slideIndex) => (
              <div
                key={slideIndex}
                className="footer-review-set"
                style={{ width: `${reviewSlideWidth}%`, flexBasis: `${reviewSlideWidth}%` }}
                aria-hidden={slideIndex !== reviewOffset}
              >
                {slide.map((review) => (
                  <article key={review.name} className="footer-review-card">
                    <div className="flex items-start gap-3">
                      <img src={review.image} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">{review.name}</p>
                        <p className="mt-1 truncate text-xs text-aqua/60">{review.country}</p>
                      </div>
                      {review.status && (
                        <span className="footer-review-status rounded-full bg-white/10 px-3 py-1 text-[0.65rem] text-aqua/75">
                          {review.status}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs">
                      <span className="tracking-[0.12em] text-volt" aria-hidden="true">★★★★★</span>
                      <span className="sr-only">5 out of 5 stars</span>
                      <span className="font-semibold text-white">5</span>
                      <span className="text-white/35">·</span>
                      <span className="text-aqua/55">{review.date}</span>
                    </div>
                    <p className="footer-review-copy mt-2 text-sm leading-relaxed text-aqua/80">{review.text}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-deep to-transparent sm:w-16" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-deep to-transparent sm:w-16" aria-hidden="true" />
      </section>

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
              <p className="mt-2 flex items-center gap-2 text-sm text-black/70">
                <MapPin size={16} aria-hidden="true" />
                <span>Sabzazar Colony Multan, Pakistan</span>
              </p>
            </div>
            <div className="mt-8">
              <p className="eyebrow text-[0.62rem] text-black">Follow us</p>
              <div className="mt-4 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ZERVV on ${social.label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-black/70 transition-colors hover:border-volt hover:bg-volt hover:text-ink"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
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