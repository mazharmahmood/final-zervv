import basslineSessions from "@/assets/client-logos/bassline-sessions.webp";
import careGardenUpdated from "@/assets/client-logos/care-garden-updated.jpg";
import creatik from "@/assets/client-logos/creatik.webp";
import reminderStyle from "@/assets/client-logos/reminder-style.webp";
import resortDance from "@/assets/client-logos/resort-dance.webp";
import servicezUpdated from "@/assets/client-logos/servicez-updated.jpg";
import theVirtualz from "@/assets/client-logos/the-virtualz.webp";
import uDivine from "@/assets/client-logos/u-divine.webp";
import vervi from "@/assets/client-logos/vervi.webp";
import wowGlobalWellnessUpdated from "@/assets/client-logos/wow-global-wellness-updated.jpg";

type ClientLogo = { name: string; src: string };

const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Resort Dance", src: resortDance },
  { name: "The Virtualz", src: theVirtualz },
  { name: "U-Divine Enterprises", src: uDivine },
  { name: "Reminder Style", src: reminderStyle },
  { name: "Bassline Sessions", src: basslineSessions },
  { name: "Creatik", src: creatik },
  { name: "Vervi", src: vervi },
];

export const PAID_MEDIA_AD_CLIENT_LOGOS: ClientLogo[] = [
  { name: "W.O.W Global Wellness", src: wowGlobalWellnessUpdated },
  { name: "Care Garden Assisted Living", src: careGardenUpdated },
  { name: "Servicez", src: servicezUpdated },
];

export function ClientLogoMarquee({
  logos = CLIENT_LOGOS,
  monochrome = false,
}: {
  logos?: ClientLogo[];
  monochrome?: boolean;
}) {
  return (
    <div
      className="client-logo-marquee mt-14 lg:mt-20"
      aria-label="Client brand logos moving from left to right"
    >
      <div className="client-logo-track">
        {[false, true].map((duplicate) => (
          <div
            key={String(duplicate)}
            className="client-logo-group flex w-[1680px] shrink-0 items-center sm:w-[2016px] lg:w-[2200px]"
            role="list"
            aria-label={duplicate ? undefined : "Client brands"}
            aria-hidden={duplicate || undefined}
          >
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="group/logo flex min-w-0 flex-1 items-center justify-center px-2"
                role="listitem"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={`max-h-[68px] max-w-[190px] object-contain transition-[filter] duration-300${monochrome ? " grayscale group-hover/logo:grayscale-0" : ""}`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const CLIENT_NAMES = [
  { name: "PTC", className: "font-sans text-[2rem] font-semibold tracking-[-0.06em]" },
  { name: "SOLARWINDS", className: "font-sans text-[1.25rem] font-medium tracking-[0.08em]" },
  { name: "LexisNexis", className: "font-sans text-[1.75rem] font-medium tracking-[-0.05em]" },
  { name: "BLUEBEAM", className: "font-sans text-[1.45rem] font-bold tracking-[-0.04em]" },
  { name: "N-ABLE", className: "font-sans text-[1.8rem] font-bold tracking-[0.02em]" },
  { name: "B BRAUN", className: "font-serif text-[1.55rem] font-bold tracking-[-0.04em]" },
  { name: "SAFEGUARD GLOBAL", className: "font-sans text-[1.15rem] font-bold leading-[0.9]" },
  { name: "WEGLOT", className: "font-sans text-[1.7rem] font-bold tracking-[0.04em]" },
  { name: "aras", className: "font-sans text-[1.8rem] font-medium tracking-[0.02em]" },
  { name: "Nayax", className: "font-sans text-[1.9rem] font-bold" },
  { name: "klarx", className: "font-sans text-[1.9rem] font-bold tracking-[-0.04em]" },
  { name: "melos", className: "font-serif text-[1.8rem] font-semibold italic" },
];

export function ClientNameMarquee() {
  return (
    <div className="client-logo-marquee mt-14 lg:mt-20" aria-label="Client brand logos moving from left to right">
      <div className="client-logo-track">
        {[false, true].map((duplicate) => (
          <div
            key={String(duplicate)}
            className="client-logo-group grid w-[1680px] shrink-0 grid-cols-6 items-center gap-y-10 px-4 sm:w-[2016px] lg:w-[2200px] lg:gap-y-12"
            role="list"
            aria-label={duplicate ? undefined : "Client brands"}
            aria-hidden={duplicate || undefined}
          >
            {CLIENT_NAMES.map((logo) => (
              <div key={`${logo.name}-${String(duplicate)}`} className="flex h-16 items-center justify-center px-4 text-[#777b7b]" role="listitem">
                <span className={logo.className}>{logo.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

type LogoDisplay = "names-marquee" | "static-grid" | "image-marquee";

export function PaidMediaTrustSection({
  logoDisplay = "names-marquee",
  trustCopy = "mediacharge",
  additionalLogos = [],
  monochromeLogos = false,
}: {
  logoDisplay?: LogoDisplay;
  trustCopy?: "mediacharge" | "zervv";
  additionalLogos?: ClientLogo[];
  monochromeLogos?: boolean;
}) {
  const logos = [...CLIENT_LOGOS, ...additionalLogos];

  return (
    <section className="bg-white py-16 text-ink sm:py-20 lg:py-24" aria-label="Trusted by industry leaders">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-[1360px] font-display text-[clamp(2.2rem,4vw,4.5rem)] font-normal leading-[1.12] tracking-[-0.035em] text-black">
          {trustCopy === "zervv" ? (
            <>
              20+ industry leaders, high-growth startups and publicly listed{" "}
              <span className="text-black/25">companies trust Zervv.</span>
            </>
          ) : (
            <>
              50+ industry leaders, high-growth startups and publicly listed{" "}
              <span className="text-black/25">companies trust Mediacharge.</span>
            </>
          )}
        </h2>
        {logoDisplay === "static-grid" ? (
          <div className="mt-14 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6 lg:gap-x-10" role="list" aria-label="Client brands">
            {logos.map((logo) => (
              <div key={logo.name} className="flex h-20 items-center justify-center" role="listitem">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={`max-h-[68px] max-w-[190px] object-contain${monochromeLogos ? " grayscale" : ""}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : logoDisplay === "image-marquee" ? (
          <ClientLogoMarquee logos={logos} monochrome={monochromeLogos} />
        ) : (
          <ClientNameMarquee />
        )}
      </div>
    </section>
  );
}
