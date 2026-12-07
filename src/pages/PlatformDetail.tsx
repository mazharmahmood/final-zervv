import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, BarChart3, Bookmark, ChartPie, Diamond, Heart, MessageCircle, MoreHorizontal, Network, Radar, Repeat2, Search, Send, ThumbsUp, UsersRound } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { categoryPageSlug, type platformBySlug } from "@/data/site";
import { CTASection, PageHero } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { Button, SectionHeading } from "@/components/ui";
import { PaidMediaCreativeReel, type CreativeStory } from "@/components/PaidMediaCreativeReel";
import { PaidMediaConsultationCTA } from "@/components/PaidMediaConsultationCTA";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { PHOTO_AWAIS } from "@/assets/team/photos";

type Platform = NonNullable<ReturnType<typeof platformBySlug>>;

type PlatformPageCopy = {
  eyebrow: string;
  description: string;
  previewQuery: string;
  previewTitle: string;
  previewText: string;
  previewHighlights: string[];
};

const PLATFORM_SECTION_COPY = {
  intelligenceTitle: "Search Intelligence is the baseline to win a market.",
  intelligenceText: "From tracking, bidding, campaigns and reporting — only the best brands win this game.",
  strategyEyebrow: "A smarter search strategy",
  strategyTitle: "Make every click work harder.",
  strategies: [
    { title: "Reach real intent", text: "Connect your offer with people actively searching for the solutions you provide." },
    { title: "Improve what converts", text: "Use landing-page and campaign signals to make every step in the journey more effective." },
    { title: "Measure meaningful growth", text: "Track outcomes that matter to your business and optimize investment with confidence." },
  ],
};

const GOOGLE_ADS_AI_DRIVERS = [
  {
    icon: Network,
    title: "AI lead scoring",
    description:
      "Every lead scored on fit and intent in seconds. Sales calls the best first.",
  },
  {
    icon: Radar,
    title: "Value-based bidding",
    description:
      "Lead and deal values back to Google daily. Bids follow profit, not form fills.",
  },
  {
    icon: Diamond,
    title: "Generative assets, tested",
    description:
      "Hundreds of ad and asset variants drafted by AI. Only the winners stay live.",
  },
  {
    icon: ChartPie,
    title: "Budget intelligence",
    description:
      "Auctions, CPCs and conversion rates watched hourly. Money moves to what converts.",
  },
] as const;

const PLATFORM_PAGE_COPY: Record<string, PlatformPageCopy> = {
  "google-ads": {
    eyebrow: "Google Ads · Search growth",
    description: "Capture high-intent demand and turn search activity into measurable business growth.",
    previewQuery: "performance marketing agency",
    previewTitle: "Performance Marketing Built for Measurable Growth",
    previewText: "Reach the right audience with thoughtful campaign strategy, relevant creative and clear conversion measurement.",
    previewHighlights: ["Campaign strategy", "Audience and creative testing", "Clear performance reporting"],
  },
  "meta-ads": {
    eyebrow: "Meta Ads · Paid social",
    description: "Creative-led demand at scale.",
    previewQuery: "Meta advertising strategy",
    previewTitle: "Creative-led campaigns built to grow",
    previewText: "Bring audience insight, scroll-stopping creative and clear measurement together across Meta placements.",
    previewHighlights: ["Campaign strategy", "Creative testing", "Performance reporting"],
  },
  "tiktok-ads": {
    eyebrow: "TikTok Ads · Social growth",
    description: "Turn creative attention into measurable growth with campaigns shaped around your audience and goals.",
    previewQuery: "TikTok advertising strategy",
    previewTitle: "Creative-led campaigns, built for growth",
    previewText: "Pair engaging short-form creative with clear targeting, thoughtful testing and conversion measurement.",
    previewHighlights: ["Creative-led campaigns", "Audience and format testing", "Measurable campaign outcomes"],
  },
  "linkedin-ads": {
    eyebrow: "LinkedIn Ads · B2B growth",
    description: "Precision targeting for a stronger B2B pipeline.",
    previewQuery: "B2B marketing campaign",
    previewTitle: "B2B campaigns built around your audience",
    previewText: "Bring audience insight, relevant messaging and clear measurement together in one focused campaign plan.",
    previewHighlights: ["Audience and account planning", "Relevant campaign messaging", "Pipeline-focused measurement"],
  },
  "chatgpt-ads": {
    eyebrow: "ChatGPT Ads · AI discovery",
    description: "Explore AI advertising opportunities with clear goals, thoughtful messaging and accountable measurement.",
    previewQuery: "AI advertising strategy",
    previewTitle: "A clear strategy for AI-led discovery",
    previewText: "Connect audience needs, useful messaging and campaign measurement in an evolving discovery landscape.",
    previewHighlights: ["Audience and intent planning", "Useful, relevant messaging", "Clear campaign measurement"],
  },
};

const SEARCH_NETWORK_NODES = Array.from({ length: 76 }, (_, index) => {
  const angle = index * 2.399963;
  const radius = 18 + Math.sqrt((index + 1) / 76) * 218;
  const x = 260 + Math.cos(angle) * radius;
  const y = 260 + Math.sin(angle) * radius;
  return {
    x,
    y,
    scatterX: 28 + ((index * 137 + 59) % 464) - x,
    scatterY: 28 + ((index * 241 + 137) % 464) - y,
    radius: index % 13 === 0 ? 8 : index % 5 === 0 ? 5 : index % 3 === 0 ? 3.5 : 2,
    color: index % 17 === 0 ? "#1fe607" : index % 5 === 0 ? "#0c3640" : index % 3 === 0 ? "#999999" : "#d7d7d7",
  };
});

function PlatformNetworkGraphic() {
  return (
    <svg
      viewBox="0 0 520 520"
      role="img"
      aria-label="Marketing signals connected to a central campaign hub"
      className="mx-auto w-full max-w-[620px]"
    >
      {SEARCH_NETWORK_NODES.map((node, index) => {
        const nodeStyle: CSSProperties & { "--scatter-x": string; "--scatter-y": string } = {
          "--scatter-x": `${node.scatterX}px`,
          "--scatter-y": `${node.scatterY}px`,
        };
        return (
          <g key={index}>
            <line
              x1="260"
              y1="260"
              x2={node.x}
              y2={node.y}
              stroke="#0c3640"
              strokeOpacity="0.13"
              strokeWidth="1"
              className="search-network-spoke"
            />
            {index % 8 === 0 && (
              <line
                x1="260"
                y1="260"
                x2={node.x}
                y2={node.y}
                pathLength="1"
                className="search-network-flow"
              />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.radius}
              fill={node.color}
              className="search-network-node"
              style={nodeStyle}
            />
          </g>
        );
      })}
      <circle cx="260" cy="260" r="17" className="search-network-core-ripple" />
      <circle cx="260" cy="260" r="13" fill="#1fe607" className="search-network-core" />
      <circle cx="260" cy="260" r="5" fill="#092228" />
    </svg>
  );
}

type MetaAdCreative = CreativeStory & {
  intro: string;
  clientName: string;
  storyName: string;
  logoMonogram: string;
  followers: string;
  reactions: number;
};

const META_AD_CREATIVES: MetaAdCreative[] = [
  {
    title: "ProPlan Engineering",
    clientName: "ProPlan Engineering",
    storyName: "ProPlan",
    logoMonogram: "P",
    followers: "8.2K",
    reactions: 624,
    intro: "Planning, design and project coordination for smarter, safer builds.",
    alt: "ProPlan Engineering campaign creative",
    media: { type: "image", src: "/meta-ads/proplan-engineering.webp" },
  },
  {
    title: "SkillSpring Academy",
    clientName: "SkillSpring Academy",
    storyName: "SkillSpring",
    logoMonogram: "SS",
    followers: "11.6K",
    reactions: 583,
    intro: "Flexible online courses for modern careers.",
    alt: "SkillSpring Academy campaign creative",
    media: { type: "image", src: "/meta-ads/skillspring-academy.webp" },
  },
  {
    title: "ShopVerse Weekend Sale",
    clientName: "ShopVerse",
    storyName: "ShopVerse",
    logoMonogram: "SV",
    followers: "5.4K",
    reactions: 712,
    intro: "A limited-time offer for shoppers ready to find something new.",
    alt: "ShopVerse Weekend Sale campaign creative",
    media: { type: "image", src: "/meta-ads/shopverse-weekend-sale.webp" },
  },
  {
    title: "FitPulse Fitness App",
    clientName: "FitPulse Fitness App",
    storyName: "FitPulse",
    logoMonogram: "F",
    followers: "18.4K",
    reactions: 756,
    intro: "Workouts, progress tracking and motivation in one app.",
    alt: "FitPulse Fitness App campaign creative",
    media: { type: "image", src: "/meta-ads/fitpulse-fitness-app.webp" },
  },
  {
    title: "SoftFlow Solutions",
    clientName: "SoftFlow Solutions",
    storyName: "SoftFlow",
    logoMonogram: "S",
    followers: "3.8K",
    reactions: 492,
    intro: "Custom software, system integration and scalable solutions.",
    alt: "SoftFlow Solutions campaign creative",
    media: { type: "image", src: "/meta-ads/softflow-solutions.webp" },
  },
];

function MetaAdFeedGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="meta-feed-set" aria-hidden={duplicate || undefined}>
      {META_AD_CREATIVES.map((creative) => (
        <article className="meta-feed-post" key={creative.title}>
          <div className="flex items-center gap-2.5 px-3 py-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-volt via-[#16d44e] to-[#0b7759] text-[0.55rem] font-bold text-white shadow-sm ring-1 ring-volt/60" aria-hidden="true">
              {creative.logoMonogram}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[0.7rem] font-semibold">{creative.clientName}</span>
              <span className="block truncate text-[0.55rem] text-ink/55">{creative.followers} followers · Sponsored</span>
            </span>
            <span className="text-sm tracking-widest text-ink/55" aria-hidden="true">•••</span>
          </div>
          <div className="meta-feed-media mx-3 overflow-hidden rounded-xl bg-aqua/20">
            {creative.media.type === "video" ? (
              <video
                src={creative.media.src}
                poster={creative.media.poster}
                className="aspect-square w-full object-cover"
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                aria-label={duplicate ? undefined : creative.alt}
                aria-hidden={duplicate || undefined}
              />
            ) : (
              <img
                src={creative.media.src}
                alt={duplicate ? "" : creative.alt}
                className="block aspect-square w-full object-cover"
                loading="lazy"
              />
            )}
          </div>
          <div className="flex items-center gap-4 px-3 py-2 text-ink/75">
            <Heart size={17} />
            <MessageCircle size={17} />
            <Send size={17} />
            <Bookmark size={17} className="ml-auto" />
          </div>
          <p className="px-3 pb-1 text-[0.58rem] font-semibold text-ink/75">{creative.reactions} reactions</p>
          <p className="px-3 pb-3 text-[0.62rem] text-ink/55">{creative.intro}</p>
        </article>
      ))}
    </div>
  );
}

function MetaAdsPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] rotate-[1deg]">
      <div className="absolute -inset-8 rounded-[4rem] bg-volt/15 blur-3xl" aria-hidden="true" />
      <div className="relative aspect-[0.49] overflow-hidden rounded-[3rem] border-[7px] border-[#202725] bg-[#080b0a] p-[5px] shadow-[0_35px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/20">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[2.45rem] bg-white text-ink">
          <div className="relative flex h-10 shrink-0 items-center justify-between px-5 pt-1 text-[0.65rem] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-1 h-5 w-[5.5rem] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
            <span className="flex items-center gap-1.5" aria-label="Mobile signal and battery">
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <i className="h-1 w-[3px] rounded-sm bg-ink/70" />
                <i className="h-1.5 w-[3px] rounded-sm bg-ink/70" />
                <i className="h-2 w-[3px] rounded-sm bg-ink/70" />
                <i className="h-2.5 w-[3px] rounded-sm bg-ink/70" />
              </span>
              <span className="h-2.5 w-5 rounded-[3px] border border-ink/60 p-[2px]">
                <span className="block h-full w-[75%] rounded-[1px] bg-ink/75" />
              </span>
            </span>
          </div>
          <div className="flex h-9 shrink-0 items-center justify-between px-4">
            <span className="font-display text-sm font-semibold">Feed</span>
            <div className="flex items-center gap-3 text-ink">
              <Heart size={17} />
              <Send size={16} />
            </div>
          </div>
          <div className="flex shrink-0 items-start justify-between px-3 pb-2 pt-1">
            {META_AD_CREATIVES.map((creative, index) => (
              <div className="flex w-14 flex-col items-center gap-1" key={creative.clientName}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-tr from-[#ff8c35] via-[#d64a8a] to-[#7843b8] p-[2px]">
                  <span className="grid h-full w-full place-items-center rounded-full border-2 border-white bg-gradient-to-br from-volt via-[#16d44e] to-[#0b7759] text-[0.55rem] font-bold text-white">
                    {creative.logoMonogram}
                  </span>
                </span>
                <span className="max-w-full truncate text-[0.48rem] text-ink/70">{creative.storyName}</span>
              </div>
            ))}
          </div>
          <div className="meta-feed-window min-h-0 flex-1" aria-label="Animated mobile feed with Meta ad creative previews">
            <div className="meta-feed-track">
              <MetaAdFeedGroup />
              <MetaAdFeedGroup duplicate />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaAdsHero({ platform }: { platform: Platform }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-48 h-[700px] w-[700px] rounded-full bg-volt/15 blur-[170px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-4 top-[18%] h-[72%] w-[31%] -rotate-[23deg] bg-gradient-to-b from-volt/20 via-[#16865b]/15 to-transparent blur-2xl" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(780px,calc(100svh-76px))] max-w-[1440px] items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">
              {platform.category.short}
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <p className="eyebrow text-aqua/70">Meta Ads · Paid social</p>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Hire a {platform.name}
            <span className="mt-1 block text-volt">Powerhouse.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            Creative-led demand at scale.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/contact" variant="ghost">Get in touch</Button>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm font-medium text-aqua/75 sm:text-base">
            <span>Campaign strategy</span>
            <span>Creative testing</span>
            <span>Performance reporting</span>
          </div>
        </div>
        <div className="relative z-10 w-full">
          <MetaAdsPhone />
        </div>
      </div>
    </section>
  );
}

const META_TRUSTED_CLIENTS = [
  { name: "AFEGUARD", detail: "GLOBAL", className: "font-display text-[0.82rem] font-bold leading-[0.9] tracking-[-0.04em]" },
  { name: "melos", className: "font-display text-[1.8rem] font-semibold tracking-[0.06em]" },
  { name: "ptc", className: "font-sans text-[2rem] font-light tracking-[-0.06em]" },
  { name: "BLUEBEAM", className: "font-display text-[1.35rem] font-bold tracking-[-0.06em]" },
  { name: "B | BRAUN", className: "font-serif text-[1.45rem] font-bold tracking-[-0.05em]" },
  { name: "Lexis", className: "font-sans text-[1.55rem] font-medium tracking-[-0.05em]" },
];

function MetaAdsTrustSection() {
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

function MetaFounderSection() {
  return (
    <section className="bg-white py-20 text-ink sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:gap-20 lg:px-10">
        <div>
          <h2 className="max-w-[620px] text-[clamp(2rem,2.8vw,2.65rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            Over 3 billion people use Meta&apos;s apps every day
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-[1.55] text-deep/80 sm:text-xl">
            Meta&apos;s AI decides who sees your ad. What it can&apos;t decide is whether the ad is worth stopping for.
            That&apos;s why we produce and test creative every week, so the algorithm always has a winner to scale.
          </p>
          <p className="mt-8 text-sm font-medium text-ink sm:text-base">
            Awais Nadeem<span className="font-normal text-deep/55">, CEO &amp; Founder</span>
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-[540px] overflow-hidden rounded-[24px] bg-aqua">
          <img
            src={PHOTO_AWAIS}
            alt="Awais Nadeem, CEO and Founder of ZERVV"
            className="aspect-[0.88] w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

type LinkedInAdPostData = CreativeStory & {
  intro: string;
  clientName: string;
  logoMonogram: string;
  followers: string;
  reactions: number;
};

const LINKEDIN_AD_POSTS: LinkedInAdPostData[] = [
  {
    title: "FlowWorks workflow automation",
    clientName: "FlowWorks",
    logoMonogram: "F",
    followers: "12.8K",
    reactions: 276,
    intro: "Reduce manual work and automate your team's workflow.",
    alt: "FlowWorks ad creative promoting workflow automation and reduced manual work",
    media: { type: "image", src: "/linkedin-ads/flowworks-workflow-automation.webp" },
  },
  {
    title: "GrowthEdge performance marketing",
    clientName: "GrowthEdge",
    logoMonogram: "G",
    followers: "8.1K",
    reactions: 531,
    intro: "Bring in more qualified leads with less wasted spend.",
    alt: "GrowthEdge ad creative about generating more leads with less wasted spend",
    media: { type: "image", src: "/linkedin-ads/growthedge-performance-marketing.webp" },
  },
  {
    title: "PrimeRealty real estate marketing",
    clientName: "PrimeRealty",
    logoMonogram: "P",
    followers: "6.7K",
    reactions: 421,
    intro: "Reach better-fit buyers and help properties stand out.",
    alt: "PrimeRealty ad creative about finding better buyers and closing faster",
    media: { type: "image", src: "/linkedin-ads/primerealty-real-estate.webp" },
  },
  {
    title: "ShopVerse ecommerce growth",
    clientName: "ShopVerse",
    logoMonogram: "SV",
    followers: "15.2K",
    reactions: 689,
    intro: "Turn more product browsers into buyers with focused campaigns.",
    alt: "ShopVerse ad creative about converting ecommerce browsers into buyers",
    media: { type: "image", src: "/linkedin-ads/shopverse-ecommerce.webp" },
  },
  {
    title: "Nova Engineering project marketing",
    clientName: "Nova Engineering",
    logoMonogram: "N",
    followers: "4.5K",
    reactions: 304,
    intro: "Help complex engineering projects reach the right decision-makers.",
    alt: "Nova Engineering ad creative showcasing real-world engineering projects",
    media: { type: "image", src: "/linkedin-ads/nova-engineering-projects.webp" },
  },
];

function LinkedInAdPost({ post, duplicate = false }: { post: typeof LINKEDIN_AD_POSTS[number]; duplicate?: boolean }) {
  return (
    <article className="linkedin-feed-slide flex flex-col bg-white text-ink" aria-hidden={duplicate || undefined}>
      <div className="flex shrink-0 items-center gap-2.5 px-3 pt-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-volt via-[#16d44e] to-[#0b7759] text-[0.58rem] font-bold text-white shadow-sm ring-1 ring-volt/60" aria-hidden="true">{post.logoMonogram}</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[0.69rem] font-semibold">{post.clientName}</span>
          <span className="block truncate text-[0.53rem] text-ink/55">{post.followers} followers · Sponsored</span>
        </span>
        <span className="shrink-0 text-[0.62rem] font-semibold text-[#0a66c2]">+ Follow</span>
        <MoreHorizontal size={17} className="shrink-0 text-ink/55" aria-hidden="true" />
      </div>
      <p className="shrink-0 px-3 pb-2 pt-2 text-[0.66rem] leading-relaxed text-ink/80">{post.intro}</p>
      <div className="linkedin-ad-image mx-3 aspect-square shrink-0 overflow-hidden rounded-lg bg-aqua/20">
        {post.media.type === "video" ? (
          <video
            src={post.media.src}
            poster={post.media.poster}
            className="block h-full w-full object-cover"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-label={duplicate ? undefined : post.alt}
            aria-hidden={duplicate || undefined}
          />
        ) : (
          <img
            src={post.media.src}
            alt={duplicate ? "" : post.alt}
            className="block h-full w-full object-contain"
            loading="lazy"
          />
        )}
      </div>
      <div className="mx-3 mt-2 flex shrink-0 items-center justify-between gap-3 border border-ink/10 px-3 py-2">
        <span className="min-w-0">
          <span className="block truncate text-[0.61rem] font-semibold">{post.clientName}</span>
          <span className="block text-[0.53rem] text-ink/55">Sponsored content</span>
        </span>
        <span className="shrink-0 rounded-full border border-[#0a66c2] px-3 py-1 text-[0.56rem] font-semibold text-[#0a66c2]">Learn more</span>
      </div>
      <div className="flex shrink-0 items-center justify-between px-3 pt-2 text-[0.56rem] text-ink/60">
        <span className="font-semibold">{post.reactions} reactions</span>
        <span>Sponsored</span>
      </div>
      <div className="flex shrink-0 items-center justify-between px-3 py-2 text-[0.56rem] text-ink/60">
        <span className="inline-flex items-center gap-1"><ThumbsUp size={13} /> Like</span>
        <span className="inline-flex items-center gap-1"><MessageCircle size={13} /> Comment</span>
        <span className="inline-flex items-center gap-1"><Repeat2 size={13} /> Repost</span>
        <span className="inline-flex items-center gap-1"><Send size={12} /> Send</span>
      </div>
    </article>
  );
}

function LinkedInAdsPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[370px] rotate-[1deg]">
      <div className="pointer-events-none absolute -inset-9 rounded-[4rem] bg-volt/10 blur-3xl" aria-hidden="true" />
      <div className="relative aspect-[0.49] overflow-hidden rounded-[3rem] border-[7px] border-[#202725] bg-[#080b0a] p-[5px] shadow-[0_35px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/20">
        <div className="flex h-full flex-col overflow-hidden rounded-[2.45rem] bg-white text-ink">
          <div className="relative flex h-10 shrink-0 items-center justify-between px-5 pt-1 text-[0.65rem] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-1 h-5 w-[5.5rem] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
            <span className="flex items-center gap-1.5 text-[0.58rem]" aria-label="Mobile signal and battery">
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <i className="h-1 w-[3px] rounded-sm bg-ink/70" />
                <i className="h-1.5 w-[3px] rounded-sm bg-ink/70" />
                <i className="h-2 w-[3px] rounded-sm bg-ink/70" />
                <i className="h-2.5 w-[3px] rounded-sm bg-ink/70" />
              </span>
              <span className="h-2.5 w-5 rounded-[3px] border border-ink/60 p-[2px]">
                <span className="block h-full w-[75%] rounded-[1px] bg-ink/75" />
              </span>
            </span>
          </div>
          <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-ink/10 px-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-sm bg-[#0a66c2] font-display text-sm font-bold text-white">in</span>
            <span className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-full border border-ink/15 bg-aqua/30 px-3 text-[0.61rem] text-ink/55">
              <Search size={13} /> Search
            </span>
            <MessageCircle size={19} className="shrink-0 text-ink/70" />
          </div>
          <div className="flex h-9 shrink-0 items-center justify-between border-b border-ink/10 px-3 text-[0.64rem]">
            <span className="font-semibold">Feed</span>
            <span className="inline-flex items-center gap-1 text-ink/55">Top posts <MoreHorizontal size={15} /></span>
          </div>
          <div className="linkedin-feed-window min-h-0 flex-1" aria-label="Client LinkedIn sponsored posts, changing every 4.5 seconds">
            <div className="linkedin-feed-track">
              {[...LINKEDIN_AD_POSTS, ...LINKEDIN_AD_POSTS].map((post, index) => (
                <LinkedInAdPost key={`${post.title}-${index}`} post={post} duplicate={index >= LINKEDIN_AD_POSTS.length} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LinkedInAdsHero({ platform }: { platform: Platform }) {
  const pageCopy = PLATFORM_PAGE_COPY[platform.slug];

  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-48 h-[700px] w-[700px] rounded-full bg-volt/10 blur-[170px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-12 top-[14%] h-[78%] w-[40%] rotate-[18deg] bg-gradient-to-b from-white/[0.08] via-[#0a66c2]/[0.08] to-transparent blur-xl" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(780px,calc(100svh-76px))] max-w-[1440px] items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">
              {platform.category.short}
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <p className="eyebrow text-aqua/70">{pageCopy.eyebrow}</p>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Hire a LinkedIn
            <span className="mt-1 block text-volt">Powerhouse.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">{pageCopy.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/contact" variant="ghost">Get in touch</Button>
          </div>
          <div className="mt-9 border-t border-white/15 pt-5">
            <p className="eyebrow text-[0.58rem] text-aqua/50">Trusted by ambitious teams</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-white/85">
              {META_TRUSTED_CLIENTS.slice(2, 6).map((client) => (
                <span key={client.name} className={client.className}>{client.name}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="relative z-10 w-full">
          <LinkedInAdsPhone />
        </div>
      </div>
    </section>
  );
}

const LINKEDIN_AUDIENCE_STATS = [
  { value: "1B+", text: "Professionals on LinkedIn worldwide" },
  { value: "4 in 5", text: "Members who drive business decisions" },
  { value: "40%", text: "Of B2B marketers rate LinkedIn the most effective platform for quality leads" },
  { value: "2×", text: "Higher conversion rates than other ad channels" },
];

function LinkedInAudienceStats() {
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

function LinkedInGrowthSection() {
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

export default function PlatformDetail({ platform }: { platform: Platform }) {
  const pageCopy = PLATFORM_PAGE_COPY[platform.slug];

  useSeo(
    `${platform.name} Services`,
    `${platform.category.description} Explore related ${platform.category.name.toLowerCase()} services from ZERVV.`,
  );

  return (
    <>
      {platform.slug === "meta-ads" ? (
        <MetaAdsHero platform={platform} />
      ) : platform.slug === "linkedin-ads" ? (
        <LinkedInAdsHero platform={platform} />
      ) : pageCopy ? (
        <section className="grain relative isolate overflow-hidden bg-ink text-white">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
          <div className="relative mx-auto grid min-h-[min(780px,calc(100svh-76px))] max-w-[1440px] items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-10 lg:pb-20">
            <div className="relative z-10">
              <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
                <Link to="/" className="ulink hover:text-white">Home</Link>
                <span className="text-white/30">/</span>
                <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">
                  {platform.category.short}
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-volt">{platform.name}</span>
              </nav>
              <p className="eyebrow text-aqua/70">{pageCopy.eyebrow}</p>
              <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
                Hire a {platform.name}
                <span className="mt-1 block text-volt">Powerhouse.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
                {pageCopy.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="volt">Free Strategy Call</Button>
                <Button to={`/services/${categoryPageSlug(platform.category.key)}`} variant="ghost">
                  {`Explore ${platform.category.short}`}
                </Button>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm font-medium text-aqua/75 sm:text-base">
                <span>Search strategy</span>
                <span>Conversion tracking</span>
                <span>Continuous optimization</span>
              </div>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[700px] lg:max-w-none">
              <div
                className="overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_36px_100px_-40px_rgba(0,0,0,0.8)] sm:rounded-[30px]"
                role="img"
                aria-label="Preview of a Google search result for a performance marketing campaign"
              >
                <div className="flex h-11 items-center gap-2 border-b border-ink/10 bg-aqua/70 px-4 sm:h-14 sm:px-6">
                  <span className="h-2.5 w-2.5 rounded-full bg-deep/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-deep/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-deep/20" />
                  <div className="ml-3 max-w-[320px] flex-1 truncate rounded-full bg-white px-4 py-1.5 text-[0.58rem] text-deep/45 sm:text-xs">
                    search: performance marketing agency
                  </div>
                </div>
                <div className="p-5 sm:p-8 lg:p-9">
                  <div className="flex items-center gap-5">
                    <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                      {platform.slug === "google-ads" ? (
                        <>
                          <span className="text-[#4285f4]">G</span>
                          <span className="text-[#ea4335]">o</span>
                          <span className="text-[#fbbc05]">o</span>
                          <span className="text-[#4285f4]">g</span>
                          <span className="text-[#34a853]">l</span>
                          <span className="text-[#ea4335]">e</span>
                        </>
                      ) : platform.name}
                    </span>
                    <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-ink/10 px-4 py-3 shadow-sm sm:px-5">
                      <Search size={16} className="shrink-0 text-deep/55" />
                      <span className="truncate text-xs text-ink/80 sm:text-sm">{pageCopy.previewQuery}</span>
                      <span className="ml-auto hidden h-4 w-px bg-ink/10 sm:block" />
                      <span className="hidden text-xs text-deep/45 sm:block">{platform.name}</span>
                    </div>
                  </div>

                  <div className="mt-7 max-w-xl">
                    <p className="text-[0.65rem] font-medium text-deep/55 sm:text-xs">Sponsored · ZERVV</p>
                    <p className="mt-2 text-sm font-medium text-deep/70 sm:text-base">
                      zervv.com <span className="text-deep/40">› {platform.category.short}</span>
                    </p>
                    <h2 className="mt-1 text-lg font-medium leading-snug text-deep sm:text-2xl">
                      {pageCopy.previewTitle}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-ink/65 sm:text-sm">
                      {pageCopy.previewText}
                    </p>
                    <div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                      {pageCopy.previewHighlights.map((item) => (
                        <div key={item} className="flex items-center justify-between py-3 text-xs text-deep/80 sm:text-sm">
                          {item}
                          <ArrowUpRight size={14} className="text-deep/45" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-xs font-medium text-ink sm:text-sm">
                      <span className="h-2 w-2 rounded-full bg-volt" />
                      Built around your business goals
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <PageHero
          eyebrow={`${platform.category.name} platform`}
          title={platform.name}
          text={platform.category.description}
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Services", to: "/services" },
            { label: platform.name },
          ]}
        />
      )}

      {platform.slug === "meta-ads" && <MetaAdsTrustSection />}
      {platform.slug === "meta-ads" && (
        <PaidMediaCreativeReel
          title="Creative is the only thing that matters"
          description="AI delivery decides who sees your ad. The creative decides whether it works. Only brands that produce and test at volume win this game."
          stories={META_AD_CREATIVES}
        />
      )}
      {platform.slug === "linkedin-ads" && <LinkedInAudienceStats />}
      {platform.slug === "linkedin-ads" && <LinkedInGrowthSection />}

      {platform.slug === "meta-ads" ? (
        <MetaFounderSection />
      ) : pageCopy && platform.slug !== "linkedin-ads" && (
        <section className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10">
            <div>
              <h2 className="max-w-xl text-[clamp(2.5rem,4.2vw,4.5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-ink">
                {PLATFORM_SECTION_COPY.intelligenceTitle}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-deep/70">
                {PLATFORM_SECTION_COPY.intelligenceText}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="dark">Free Strategy Call</Button>
                <Button to="/contact" variant="outline-dark">Get in touch</Button>
              </div>
            </div>
            <PlatformNetworkGraphic />
          </div>
        </section>
      )}

      {platform.slug === "google-ads" && (
        <section
          aria-labelledby="google-ads-ai-heading"
          className="bg-[#f7f7f7] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <h2
                id="google-ads-ai-heading"
                className="text-[clamp(2.5rem,4.2vw,4.5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-ink"
              >
                AI enables our clients with the best data quality in history
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-deep/70">
                AI turns search data into decisions: who is worth bidding for,
                what to say, and where the money goes. Four drivers, all live in
                our accounts.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark">Free Strategy Call</Button>
              <Button to="/contact" variant="outline-dark">Get in touch</Button>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
              {GOOGLE_ADS_AI_DRIVERS.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl bg-white p-6 sm:p-7">
                  <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                  <h3 className="mt-7 text-xl leading-tight text-ink">{title}</h3>
                  <p className="mt-3 leading-relaxed text-deep/70">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {platform.slug !== "meta-ads" && platform.slug !== "linkedin-ads" && pageCopy && (
        <section className="bg-aqua py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <p className="eyebrow text-deep/60">{PLATFORM_SECTION_COPY.strategyEyebrow}</p>
              <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">
                {PLATFORM_SECTION_COPY.strategyTitle}
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger>
              {PLATFORM_SECTION_COPY.strategies.map((item, index) => (
                <article
                  key={item.title}
                  className="group rounded-[24px] border border-ink/5 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-volt/50 hover:shadow-[0_24px_50px_-30px_rgba(9,34,40,0.3)] sm:p-8"
                >
                  <p className="font-label text-[0.62rem] text-deep/45">0{index + 1}</p>
                  <h3 className="mt-7 text-2xl text-ink transition-colors group-hover:text-deep">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-deep/70">{item.text}</p>
                  <span className="mt-7 block h-[3px] w-9 rounded-full bg-volt transition-all duration-500 group-hover:w-16" />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {platform.slug !== "meta-ads" && platform.slug !== "linkedin-ads" && (
        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col gap-6 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-deep/50">Where we work</p>
                <h2 className="mt-4 max-w-3xl text-3xl text-ink sm:text-5xl">
                  Part of our {platform.category.name.toLowerCase()} toolkit.
                </h2>
              </div>
              <Link
                to={`/services/${categoryPageSlug(platform.category.key)}`}
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-deep hover:text-ink"
              >
                Explore {platform.category.short} services <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-12">
              <SectionHeading eyebrow="Related services" title="Ways we can *help.*" />
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
                {platform.services.map((service, index) => (
                  <ServiceCard key={service.slug} s={service} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {platform.slug === "linkedin-ads" && (
        <PaidMediaCreativeReel
          title="Scroll stoppers, built for LinkedIn"
          description="Every format the platform offers, produced in-house and tested weekly against your ICP."
          stories={LINKEDIN_AD_POSTS}
        />
      )}

      {platform.slug === "meta-ads" ? <PaidMediaConsultationCTA /> : <CTASection />}
    </>
  );
}