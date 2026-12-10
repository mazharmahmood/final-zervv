import basslineSessions from "@/assets/client-logos/bassline-sessions.webp";
import careGarden from "@/assets/client-logos/care-garden.webp";
import creatik from "@/assets/client-logos/creatik.webp";
import pettyWednesday from "@/assets/client-logos/petty-wednesday.webp";
import reminderStyle from "@/assets/client-logos/reminder-style.webp";
import resortDance from "@/assets/client-logos/resort-dance.webp";
import servicez from "@/assets/client-logos/servicez.webp";
import theVirtualz from "@/assets/client-logos/the-virtualz.webp";
import uDivine from "@/assets/client-logos/u-divine.webp";
import vervi from "@/assets/client-logos/vervi.webp";
import wowGlobalWellness from "@/assets/client-logos/wow-global-wellness.webp";

const CLIENT_LOGOS = [
  { name: "Resort Dance", src: resortDance },
  { name: "The Virtualz", src: theVirtualz },
  { name: "U-Divine Enterprises", src: uDivine },
  { name: "Reminder Style", src: reminderStyle },
  { name: "Bassline Sessions", src: basslineSessions },
  { name: "Creatik", src: creatik },
  { name: "Servicez", src: servicez },
  { name: "Care Garden Assisted Living", src: careGarden },
  { name: "W.O.W Global Wellness", src: wowGlobalWellness },
  { name: "Petty Wednesday", src: pettyWednesday },
  { name: "Vervi", src: vervi },
];

export function ClientLogoMarquee() {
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
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex min-w-0 flex-1 items-center justify-center px-2"
                role="listitem"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-[68px] max-w-[190px] object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PaidMediaTrustSection() {
  return (
    <section className="bg-white py-16 text-ink sm:py-20 lg:py-24" aria-label="Trusted by industry leaders">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-[1360px] font-sans text-[clamp(2.2rem,4vw,4.5rem)] font-normal leading-[1.12] tracking-[-0.035em] text-black">
          20+ industry leaders, high-growth startups, and publicly listed{" "}
          <span className="text-black/25">companies trust Zervv.</span>
        </h2>
        <ClientLogoMarquee />
      </div>
    </section>
  );
}
