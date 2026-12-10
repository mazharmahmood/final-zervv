import { BarChart3, Network, UsersRound } from "lucide-react";
import { PHOTO_AWAIS } from "@/assets/team/photos";

const LINKEDIN_AUDIENCE_STATS = [
  { value: "1B+", text: "Professionals on LinkedIn worldwide" },
  { value: "4 in 5", text: "Members who drive business decisions" },
  { value: "40%", text: "Of B2B marketers rate LinkedIn the most effective platform for quality leads" },
  { value: "2x", text: "Higher conversion rates than other ad channels" },
];

export function LinkedInAudienceStats() {
  return (
    <section className="bg-white py-16 text-ink sm:py-20 lg:py-24" aria-labelledby="linkedin-audience-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <h2 id="linkedin-audience-title" className="max-w-none text-[clamp(2.25rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.035em]">
          Your whole buying committee is on LinkedIn.
        </h2>
        <p className="mt-5 max-w-4xl text-base leading-relaxed text-deep/75 sm:text-lg">
          No other platform lets you reach decision-makers by role, seniority, industry and company, and keep reaching them until they are ready to buy.
        </p>
        <div className="mt-14 grid gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-y-0">
          {LINKEDIN_AUDIENCE_STATS.map((stat, index) => (
            <article
              key={stat.value}
              className={[
                "py-1",
                index > 0 ? "sm:border-l sm:border-ink/15 sm:pl-7 lg:pl-8" : "sm:pr-7 lg:pr-8",
                index === 2 ? "sm:border-l-0 lg:border-l" : "",
              ].join(" ")}
            >
              <p className="text-[clamp(2.5rem,4.2vw,4rem)] leading-none tracking-[-0.04em]">{stat.value}</p>
              <p className="mt-4 max-w-[18rem] text-base leading-relaxed text-deep/75 sm:text-lg">{stat.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const LINKEDIN_GROWTH_POINTS = [
  {
    icon: UsersRound,
    title: "Reach the right people",
    text: "Target by job title, seniority, company size and account list.",
  },
  {
    icon: Network,
    title: "Build trust before the call",
    text: "Thought-leadership ads and video put your experts in front of buyers early.",
  },
  {
    icon: BarChart3,
    title: "Measure to pipeline",
    text: "Lead-gen forms and CRM sync show which campaigns create opportunities.",
  },
];

export function LinkedInGrowthSection() {
  return (
    <section className="bg-white px-5 py-5 sm:px-8 sm:py-8 lg:px-10" aria-label="How LinkedIn Ads support business growth">
      <div className="relative mx-auto grid max-w-[1440px] isolate overflow-hidden rounded-[24px] bg-ink text-white shadow-[0_30px_90px_-50px_rgba(9,34,40,0.7)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-volt/10 blur-[120px]" aria-hidden="true" />
        <div className="relative min-h-[350px] overflow-hidden sm:min-h-[480px] lg:min-h-[560px]">
          <img
            src={PHOTO_AWAIS}
            alt="Awais Nadeem, CEO and Founder of ZERVV"
            className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10 lg:bg-gradient-to-r lg:from-transparent lg:via-ink/5 lg:to-ink/35" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(31,230,7,0.08),transparent_45%)]" aria-hidden="true" />
        </div>
        <div className="relative flex items-center p-5 sm:p-8 lg:px-10 lg:py-12">
          <div className="relative w-full rounded-[20px] border border-white/10 bg-white/[0.045] px-5 py-2 sm:px-7">
            {LINKEDIN_GROWTH_POINTS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="flex gap-4 border-b border-white/10 py-6 last:border-b-0 sm:gap-5 sm:py-7">
                <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-volt/20 bg-volt/10 text-volt sm:h-12 sm:w-12">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug sm:text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-aqua/70 sm:text-base">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
