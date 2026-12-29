import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, BarChart3, Bell, Bookmark, ChartPie, Database, Diamond, Eye, Heart, Mail, MessageCircle, MoreHorizontal, Network, Play, Radar, Repeat2, Search, Send, ShoppingCart, Sparkles, Target, ThumbsUp, UsersRound, Workflow, Wrench, Zap, type LucideIcon } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { Link } from "@/lib/router";
import { categoryPageSlug, platformSlug, type platformBySlug } from "@/data/site";
import { CTASection, PageHero } from "@/components/Sections";
import { ServiceCard } from "@/components/Cards";
import { Button, SectionHeading } from "@/components/ui";
import { PaidMediaCreativeReel, type CreativeShowcaseItem, type CreativeStory } from "@/components/PaidMediaCreativeReel";
import { PaidMediaConsultationCTA } from "@/components/PaidMediaConsultationCTA";
import { PaidMediaTrustSection, PAID_MEDIA_AD_CLIENT_LOGOS } from "@/components/ClientLogoMarquee";
import { LinkedInAudienceStats, LinkedInGrowthSection } from "@/components/LinkedInSections";
import { CustomCodeHeroAnimation } from "@/components/CustomCodeHeroAnimation";
import { PHOTO_AWAIS } from "@/assets/team/photos";
import { Logo } from "@/components/Logo";
import theVirtualzLogo from "@/assets/client-logos/the-virtualz.webp";
import affinityCreativeSuite from "@/assets/affinity-creative-suite.png";
import wordpressCreativeSuite from "@/assets/wordpress-c.png";
import adobePhotoshopCreativeSuite from "@/assets/adobe-photoshop-creative-suite.png";
import adobeIllustratorCreativeSuite from "@/assets/adobe-illustrator-creative-suite.png";
import figmaCreativeSuite from "@/assets/figma-creative-suite.png";
import canvaCreativeSuite from "@/assets/canva-creative-suite.png";

type Platform = NonNullable<ReturnType<typeof platformBySlug>>;

type PlatformPageCopy = {
  eyebrow?: string;
  description: string;
  previewQuery: string;
  previewTitle: string;
  previewText: string;
  previewHighlights: string[];
};

const PLATFORM_SECTION_COPY = {
  intelligenceTitle: "Search Intelligence is the baseline to win a market.",
  intelligenceText: "From tracking, bidding, campaigns and reporting — only the best brands win this game.",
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
  logoSrc: string;
  followers: string;
  reactions: number;
};

const META_AD_CREATIVES: MetaAdCreative[] = [
  {
    title: "ProPlan Engineering",
    clientName: "ProPlan Engineering",
    storyName: "ProPlan",
    logoSrc: "/meta-ads/client-logos/proplan-engineering.webp",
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
    logoSrc: "/meta-ads/client-logos/skillspring-academy.webp",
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
    logoSrc: "/meta-ads/client-logos/shopverse.webp",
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
    logoSrc: "/meta-ads/client-logos/fitpulse.webp",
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
    logoSrc: "/meta-ads/client-logos/softflow-solutions.webp",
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
            <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm ring-1 ring-ink/15">
              <img src={creative.logoSrc} alt="" aria-hidden="true" className="h-full w-full object-cover" />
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
            {META_AD_CREATIVES.map((creative) => (
              <div className="flex w-14 flex-col items-center gap-1" key={creative.clientName}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-tr from-[#ff8c35] via-[#d64a8a] to-[#7843b8] p-[2px]">
                  <img src={creative.logoSrc} alt="" aria-hidden="true" className="h-full w-full rounded-full border-2 border-white object-cover" />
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
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Hire a {platform.name}
            <span className="mt-1 block text-volt">Powerhouse.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            Creative-led demand at scale.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
          </div>
        </div>
        <div className="relative z-10 w-full">
          <MetaAdsPhone />
        </div>
      </div>
    </section>
  );
}

function MetaFounderSection() {
  return (
    <section className="bg-white py-20 text-ink sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:gap-20 lg:px-10">
        <div>
          <h2 className="max-w-[720px] text-[clamp(3rem,4.5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.035em]">
            Over 3 billion people use Meta&apos;s apps every day
          </h2>
          <p className="mt-8 max-w-[620px] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.55] text-deep/80">
            Meta&apos;s AI decides who sees your ad. What it can&apos;t decide is whether the ad is worth stopping for.
            That&apos;s why we produce and test creative every week, so the algorithm always has a winner to scale.
          </p>
          <p className="mt-8 text-base font-semibold text-ink sm:text-lg">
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
    title: "The Virtualz mission",
    clientName: "The Virtualz",
    logoMonogram: "V",
    followers: "9.4K",
    reactions: 472,
    intro: "Connecting businesses with dependable virtual professionals.",
    alt: "The Virtualz mission slide about dependable virtual professionals",
    media: { type: "image", src: "/linkedin-ads/the-virtualz-mission.png" },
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
    title: "The Virtualz dedicated VA",
    clientName: "The Virtualz",
    logoMonogram: "V",
    followers: "9.4K",
    reactions: 518,
    intro: "One dedicated virtual assistant matched to your business.",
    alt: "The Virtualz about slide about a dedicated matched virtual assistant",
    media: { type: "image", src: "/linkedin-ads/the-virtualz-about.png" },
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

const LINKEDIN_AD_SHOWCASE_ITEMS: CreativeShowcaseItem[] = LINKEDIN_AD_POSTS.map((post, index) => ({
  type: post.media.type,
  src: post.media.src,
  label: post.clientName,
  alt: post.alt,
  ...(index < 2
    ? { stackGroup: "left-stack", ...(index === 0 ? { shape: "stackNarrow" as const } : {}) }
    : index === 2
      ? { shape: "feature" as const }
      : { stackGroup: "right-stack", ...(index === 3 ? { shape: "stackNarrow" as const } : {}) }),
}));

function LinkedInAdPost({ post, duplicate = false }: { post: typeof LINKEDIN_AD_POSTS[number]; duplicate?: boolean }) {
  return (
    <article className="linkedin-feed-slide flex flex-col bg-white text-ink" aria-hidden={duplicate || undefined}>
      <div className="flex shrink-0 items-center gap-2.5 px-3 pt-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-ink/10 bg-white shadow-sm" aria-label={`${post.clientName} company logo`} role="img">
          {post.clientName === "GrowthEdge" ? (
            <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
              <rect width="40" height="40" rx="8" fill="#092228" />
              <path d="M20 8a12 12 0 1 0 10.4 18H20v-5h15.5A16 16 0 1 1 20 4v4Z" fill="#1fe607" />
              <circle cx="20" cy="20" r="3.5" fill="#fff" />
            </svg>
          ) : post.clientName === "The Virtualz" ? (
            <img src={theVirtualzLogo} alt="" className="h-full w-full object-contain p-1" aria-hidden="true" />
          ) : (
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-volt to-[#08745a] text-[0.58rem] font-bold text-white">
              {post.logoMonogram}
            </span>
          )}
        </span>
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
    <div className="relative mx-auto w-full max-w-[340px] rotate-[1deg] lg:-translate-y-2">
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
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Hire a LinkedIn
            <span className="mt-1 block text-volt">Powerhouse.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">{pageCopy.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to="/about?s=about-inquiry" variant="ghost">Get in touch</Button>
          </div>
        </div>
        <div className="relative z-10 w-full">
          <LinkedInAdsPhone />
        </div>
      </div>
    </section>
  );
}


const TIKTOK_GOALS = [
  { icon: Eye, title: "Awareness", description: "Put your brand in front of the right people as they explore new ideas." },
  { icon: UsersRound, title: "Leads", description: "Turn interested viewers into qualified conversations and enquiries." },
  { icon: ShoppingCart, title: "Sales", description: "Build a clear path from discovery to product pages and purchase." },
];

const TIKTOK_PROCESS = [
  { icon: Search, title: "Research", description: "Understand your audience, category and the conversations already happening." },
  { icon: Play, title: "Create", description: "Develop native-feeling hooks and short-form video concepts worth watching." },
  { icon: Target, title: "Launch", description: "Match objectives, audiences and placements to the outcome you want." },
  { icon: BarChart3, title: "Optimize", description: "Test, learn and refine campaigns using performance signals." },
];

const TIKTOK_FORMATS = [
  { icon: Play, kind: "feed", title: "In-Feed Ads", description: "Native video placements designed to earn attention in the For You feed.", label: "In-feed", tone: "from-volt via-aqua to-deep" },
  { icon: Sparkles, kind: "spark", title: "Spark Ads", description: "Boost organic posts while keeping the familiar feel and engagement of the original.", label: "Spark", tone: "from-aqua via-[#46a8bb] to-deep" },
  { icon: ShoppingCart, kind: "shopping", title: "Video Shopping Ads", description: "Bring product storytelling and a direct shopping action together.", label: "Shop", tone: "from-[#8ccf5d] via-aqua to-deep" },
  { icon: UsersRound, kind: "lead", title: "Lead Generation Ads", description: "Make it easy for interested viewers to take the next step and enquire.", label: "Leads", tone: "from-deep via-[#14636a] to-volt/80" },
];

const TIKTOK_STRENGTHS = [
  { icon: Sparkles, title: "Creative-first", description: "Ideas built to stop the scroll and make your offer easy to remember." },
  { icon: UsersRound, title: "Audience-focused", description: "Campaigns shaped around your ideal customer, not broad assumptions." },
  { icon: BarChart3, title: "Performance monitored", description: "Track the metrics that show whether attention is turning into action." },
  { icon: Target, title: "One accountable team", description: "Strategy, creative, campaign management and reporting work together." },
];

const CHATGPT_PROMPT_SEGMENTS = [
  { text: "We’re a ", signal: -1 },
  { text: "40-location", signal: 0 },
  { text: " dental group in ", signal: -1 },
  { text: "Dubai", signal: 1 },
  { text: ", our ", signal: -1 },
  { text: "rankings dropped", signal: 2 },
  { text: " after a site migration, budget around ", signal: -1 },
  { text: "$5k a month", signal: 3 },
  { text: ". Who should we hire?", signal: -1 },
] as const;

const CHATGPT_PROMPT_PILLS = [
  "Size · 40 locations",
  "Market · Dubai",
  "Problem · Rankings dropped",
  "Budget · $5k/month",
] as const;

function ChatGPTPromptSection() {
  const [keywordLength, setKeywordLength] = useState(0);
  const [promptLength, setPromptLength] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const keyword = "seo agency";
    const promptTotal = CHATGPT_PROMPT_SEGMENTS.reduce((total, segment) => total + segment.text.length, 0);

    if (reducedMotion) {
      setKeywordLength(keyword.length);
      setPromptLength(promptTotal);
      setShowResult(true);
      return;
    }

    let keywordIndex = 0;
    let promptIndex = 0;
    let keywordTimer: number | undefined;
    let promptTimer: number | undefined;
    let holdTimer: number | undefined;
    let promptDelayTimer: number | undefined;

    const reset = () => {
      setKeywordLength(0);
      setPromptLength(0);
      setShowResult(false);
    };

    const run = () => {
      reset();
      keywordIndex = 0;
      promptIndex = 0;

      keywordTimer = window.setInterval(() => {
        keywordIndex += 1;
        setKeywordLength(keywordIndex);
        if (keywordIndex >= keyword.length) {
          window.clearInterval(keywordTimer);
          promptDelayTimer = window.setTimeout(() => {
            promptTimer = window.setInterval(() => {
              promptIndex += 1;
              setPromptLength(promptIndex);
              if (promptIndex >= promptTotal) {
                window.clearInterval(promptTimer);
                setShowResult(true);
                holdTimer = window.setTimeout(run, 4500);
              }
            }, 45);
          }, 700);
        }
      }, 110);
    };

    run();
    return () => {
      window.clearInterval(keywordTimer);
      window.clearInterval(promptTimer);
      window.clearTimeout(promptDelayTimer);
      window.clearTimeout(holdTimer);
    };
  }, []);

  let promptRemaining = promptLength;
  let activeSignals = 0;
  let promptText = "";
  const renderedSegments = CHATGPT_PROMPT_SEGMENTS.map((segment, index) => {
    const visibleText = segment.text.slice(0, Math.max(0, promptRemaining));
    promptText += visibleText;
    promptRemaining = Math.max(0, promptRemaining - segment.text.length);
    const complete = visibleText.length === segment.text.length;
    if (segment.signal >= 0 && complete) activeSignals += 1;
    return (
      <span
        key={`${segment.text}-${index}`}
        className={segment.signal >= 0 ? `chatgpt-signal ${complete ? "chatgpt-signal-on" : ""}` : undefined}
      >
        {visibleText}
      </span>
    );
  });

  const keywordText = "seo agency".slice(0, keywordLength);
  const keywordWordCount = keywordText.trim() ? keywordText.trim().split(/\s+/).length : 0;
  const promptWordCount = promptText.trim() ? promptText.trim().split(/\s+/).length : 0;

  return (
    <section className="chatgpt-prompt-section" aria-labelledby="chatgpt-prompt-heading">
      <div className="chatgpt-prompt-inner">
        <div className="chatgpt-prompt-head">
          <h2 id="chatgpt-prompt-heading">Keywords tell us <span>what</span>. Prompts tell us <span>who</span>.</h2>
          <p>AI buyers share their size, market, problem and budget. ZERVV builds content that answers all four.</p>
        </div>
        <div className="chatgpt-prompt-grid">
          <article className="chatgpt-prompt-panel chatgpt-prompt-panel-dark">
            <p className="chatgpt-prompt-label">Search keyword</p>
            <div className="chatgpt-prompt-box chatgpt-keyword-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <span>{keywordLength ? "seo agency".slice(0, keywordLength) : ""}</span>
            </div>
            <p className="chatgpt-prompt-count">{keywordWordCount} words · 0 signals</p>
            <div className="chatgpt-prompt-pills">
              {["Business size ?", "Market ?", "Problem ?", "Budget ?"].map((pill) => (
                <span className="chatgpt-prompt-pill chatgpt-prompt-pill-empty" key={pill}>{pill}</span>
              ))}
            </div>
          </article>

          <article className="chatgpt-prompt-panel chatgpt-prompt-panel-light">
            <p className="chatgpt-prompt-label">AI prompt</p>
            <div className="chatgpt-prompt-box chatgpt-ai-box">
              {renderedSegments}
              {!showResult && promptLength < CHATGPT_PROMPT_SEGMENTS.reduce((sum, segment) => sum + segment.text.length, 0) && (
                <span className="chatgpt-caret" aria-hidden="true" />
              )}
            </div>
            <p className="chatgpt-prompt-count">{promptWordCount} words · {activeSignals} signals</p>
            <div className="chatgpt-prompt-pills">
              {CHATGPT_PROMPT_PILLS.map((pill, index) => (
                <span
                  key={pill}
                  className={`chatgpt-prompt-pill ${index < activeSignals ? "chatgpt-prompt-pill-on" : ""}`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </article>
        </div>
        <p className={`chatgpt-prompt-result ${showResult ? "chatgpt-prompt-result-on" : ""}`}>
          Keyword: <strong>0 signals</strong> <span aria-hidden="true">|</span> Prompt: <strong>4 signals</strong> — far more intent to answer.
        </p>
      </div>
    </section>
  );
}

function GoogleAdsHero({ platform }: { platform: Platform }) {
  const pageCopy = PLATFORM_PAGE_COPY[platform.slug];
  const windowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [skeleton, setSkeleton] = useState(false);
  const [visibleItems, setVisibleItems] = useState(0);
  const [headlineHit, setHeadlineHit] = useState(false);
  const [cursor, setCursor] = useState({ x: 700, y: 650, visible: false });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setQuery(pageCopy.previewQuery);
      setVisibleItems(7);
      return;
    }

    let cancelled = false;
    let loopTimer = 0;
    const timers = new Set<number>();
    const wait = (ms: number) => new Promise<void>((resolve) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        resolve();
      }, ms);
      timers.add(timer);
    });

    const play = async () => {
      while (!cancelled) {
        setQuery("");
        setLoading(false);
        setSkeleton(false);
        setVisibleItems(0);
        setHeadlineHit(false);
        setCursor({ x: 700, y: 650, visible: false });

        await wait(300);
        for (let index = 1; index <= pageCopy.previewQuery.length; index++) {
          if (cancelled) return;
          setQuery(pageCopy.previewQuery.slice(0, index));
          await wait(65);
        }
        await wait(350);
        if (cancelled) return;
        setLoading(true);
        setSkeleton(true);
        await wait(1100);
        setSkeleton(false);
        setLoading(false);

        for (let index = 1; index <= 7; index++) {
          if (cancelled) return;
          setVisibleItems(index);
          await wait(220);
        }

        await wait(700);
        const win = windowRef.current?.getBoundingClientRect();
        const title = titleRef.current?.getBoundingClientRect();
        if (win && title) {
          setCursor({
            x: title.left - win.left + title.width * 0.55,
            y: title.top - win.top + title.height * 0.6,
            visible: true,
          });
        }
        await wait(1100);
        if (cancelled) return;
        setHeadlineHit(true);
        await wait(2800);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        loopTimer = window.setTimeout(play, 0);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    if (windowRef.current) observer.observe(windowRef.current);

    return () => {
      cancelled = true;
      window.clearTimeout(loopTimer);
      timers.forEach((timer) => window.clearTimeout(timer));
      observer.disconnect();
    };
  }, [pageCopy.previewQuery]);

  const google = (
    <span className="google-hero-logo" aria-label="Google">
      <span className="text-[#4285f4]">G</span>
      <span className="text-[#ea4335]">o</span>
      <span className="text-[#fbbc05]">o</span>
      <span className="text-[#4285f4]">g</span>
      <span className="text-[#34a853]">l</span>
      <span className="text-[#ea4335]">e</span>
    </span>
  );

  return (
    <section className="google-ads-hero grain">
      <style>{`
        .google-ads-hero {
          min-height: min(780px, calc(100svh - 76px));
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: clamp(32px, 5vw, 72px);
          align-items: center;
          overflow: hidden;
          background:
            linear-gradient(rgba(223,242,245,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(223,242,245,.035) 1px, transparent 1px),
            #092228;
          background-size: 110px 110px;
          color: #fff;
          padding: 120px max(24px, calc((100% - 1440px)/2)) 80px;
        }
        .google-hero-copy { position:relative; z-index:2; max-width:720px; }
        .google-hero-copy nav { margin-bottom:40px; color:rgba(223,242,245,.65); font-size:14px; }
        .google-hero-copy h1 { margin:0; max-width:800px; font-family:var(--font-display); font-size:clamp(2.8rem,5vw,5.5rem); font-weight:400; line-height:1.05; letter-spacing:-.04em; }
        .google-hero-copy h1 span { display:block; color:var(--color-volt); }
        .google-hero-copy p { max-width:620px; margin:28px 0 0; font-family:var(--font-sans); font-size:clamp(1.05rem,1.4vw,1.35rem); line-height:1.65; color:rgba(223,242,245,.72); }
        .google-hero-actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:28px; }
        .google-hero-window {
          position:relative; justify-self:end; width:100%; max-width:760px; overflow:hidden;
          border-radius:30px; background:#fff; color:#092228;
          box-shadow:0 30px 80px rgba(0,0,0,.35);
        }
        .google-hero-bar { display:flex; align-items:center; gap:8px; height:52px; padding:0 22px; background:#e6f5f8; }
        .google-hero-bar i { width:10px; height:10px; border-radius:50%; background:#bccdd1; }
        .google-hero-url { min-width:55%; margin-left:8px; padding:7px 16px; border-radius:999px; background:#fff; color:#092228; font-size:13px; }
        .google-hero-loading { height:3px; width:100%; background:var(--color-volt); transform:scaleX(0); transform-origin:left; transition:transform .8s ease-out; }
        .google-hero-loading.is-loading { transform:scaleX(1); }
        .google-hero-body { min-height:520px; padding:30px 36px 36px; }
        .google-hero-search { display:flex; align-items:center; gap:18px; }
        .google-hero-logo { display:inline-flex; min-width:150px; font-family:var(--font-display); font-size:28px; font-weight:500; letter-spacing:-.04em; }
        .google-hero-field { flex:1; display:flex; align-items:center; min-height:54px; gap:10px; padding:12px 18px; border-radius:999px; box-shadow:0 2px 12px rgba(9,34,40,.16); white-space:nowrap; overflow:hidden; }
        .google-hero-field em { margin-left:auto; border-left:1px solid #dfe6e7; padding-left:12px; font-size:13px; font-style:normal; color:#092228; }
        .google-hero-results { position:relative; margin-top:24px; }
        .google-hero-skeleton { position:absolute; inset:0; z-index:2; opacity:0; pointer-events:none; transition:opacity .25s; }
        .google-hero-skeleton.is-visible { opacity:1; }
        .google-hero-skeleton i { display:block; height:12px; margin-bottom:14px; border-radius:8px; background:linear-gradient(90deg,#eef2f3 25%,#dde6e8 50%,#eef2f3 75%) 0 0/200% 100%; animation:google-skeleton 1.1s linear infinite; }
        .google-hero-skeleton i:nth-child(2), .google-hero-skeleton i:nth-child(5) { width:70%; }
        @keyframes google-skeleton { to { background-position:-200% 0; } }
        .google-hero-result { opacity:0; transform:translateY(18px); transition:opacity .45s, transform .55s cubic-bezier(.2,.9,.25,1.1); }
        .google-hero-result.is-visible { opacity:1; transform:none; }
        .google-hero-meta { font-size:12px; color:#557078; }
        .google-hero-site { margin-top:6px; font-size:14px; color:#092228; }
        .google-hero-result-title { max-width:600px; margin:8px 0 8px; font-family:var(--font-display); font-size:clamp(22px,2.2vw,30px); line-height:1.25; color:#092228; }
        .google-hero-result-title.is-hit { color:#1a0dab; text-decoration:underline; }
        .google-hero-desc { max-width:640px; margin:0 0 14px; font-size:15px; line-height:1.55; color:#557078; }
        .google-hero-link { display:flex; justify-content:space-between; max-width:640px; padding:11px 0; border-top:1px solid #e5e9ea; font-size:14px; }
        .google-hero-badge { display:inline-flex; align-items:center; gap:8px; margin-top:10px; padding:9px 14px; border-radius:999px; background:#e9f9e8; font-size:13px; }
        .google-hero-badge::before { content:""; width:8px; height:8px; border-radius:50%; background:var(--color-volt); }
        .google-hero-cursor { position:absolute; z-index:5; width:22px; opacity:0; transition:transform 1s cubic-bezier(.4,0,.2,1), opacity .3s; pointer-events:none; }
        @media (max-width:1000px) { .google-ads-hero { grid-template-columns:1fr; } .google-hero-window { justify-self:center; } }
        @media (max-width:560px) { .google-ads-hero { padding:110px 20px 60px; } .google-hero-body { min-height:470px; padding:24px 18px; } .google-hero-logo { min-width:120px; } .google-hero-field em { display:none; } }
        @media (prefers-reduced-motion:reduce) { .google-ads-hero * { animation:none!important; transition:none!important; } }
      `}</style>

      <div className="google-hero-copy">
        <nav aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={`/services/${categoryPageSlug(platform.category.key)}`}>{platform.category.short}</Link> / <b className="text-volt">Google Ads</b>
        </nav>
        <h1>Hire a Google Ads <span>Powerhouse.</span></h1>
        <p>{pageCopy.description}</p>
        <div className="google-hero-actions">
          <Button to="/contact" variant="volt">Free Strategy Call</Button>
          <Button to={`/services/${categoryPageSlug(platform.category.key)}`} variant="ghost">Explore Paid Media</Button>
        </div>
      </div>

      <div ref={windowRef} className="google-hero-window" role="img" aria-label="Animated Google search ad preview for ZERVV performance marketing">
        <div className="google-hero-bar">
          <i /><i /><i />
          <div className="google-hero-url">search: {query}</div>
        </div>
        <div className={`google-hero-loading ${loading ? "is-loading" : ""}`} />
        <div className="google-hero-body">
          <div className="google-hero-search">
            {google}
            <div className="google-hero-field"><Search size={16} /> <span>{query}</span><em>Google Ads</em></div>
          </div>
          <div className="google-hero-results">
            <div className={`google-hero-skeleton ${skeleton ? "is-visible" : ""}`} aria-hidden="true">
              {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
            </div>
            <div className={`google-hero-result google-hero-meta ${visibleItems >= 1 ? "is-visible" : ""}`}>Sponsored • ZERVV</div>
            <div className={`google-hero-result google-hero-site ${visibleItems >= 2 ? "is-visible" : ""}`}>zervv.com › Paid Media</div>
            <h2 ref={titleRef} className={`google-hero-result google-hero-result-title ${visibleItems >= 3 ? "is-visible" : ""} ${headlineHit ? "is-hit" : ""}`}>
              {pageCopy.previewTitle}
            </h2>
            <p className={`google-hero-result google-hero-desc ${visibleItems >= 4 ? "is-visible" : ""}`}>{pageCopy.previewText}</p>
            {pageCopy.previewHighlights.map((highlight, index) => (
              <div key={highlight} className={`google-hero-result google-hero-link ${visibleItems >= 5 + index ? "is-visible" : ""}`}>
                {highlight}<ArrowUpRight size={15} />
              </div>
            ))}
            <div className={`google-hero-result google-hero-badge ${visibleItems >= 7 ? "is-visible" : ""}`}>Built around your business goals</div>
          </div>
        </div>
        <svg
          className="google-hero-cursor"
          viewBox="0 0 20 24"
          aria-hidden="true"
          style={{ opacity: cursor.visible ? 1 : 0, transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
        >
          <path d="M2 1v18l5-4 3 8 4-2-3-7h7z" fill="#111" stroke="#fff" strokeWidth="1.5" />
        </svg>
      </div>
    </section>
  );
}

function ChatGPTAdsHero({ platform }: { platform: Platform }) {
  const pageCopy = PLATFORM_PAGE_COPY[platform.slug];

  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 left-[38%] h-[360px] w-[360px] rounded-full bg-aqua/10 blur-[140px]" aria-hidden="true" />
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
          {pageCopy.eyebrow && <p className="eyebrow text-aqua/70">{pageCopy.eyebrow}</p>}
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Hire a ChatGPT Ads
            <span className="mt-1 block text-volt">Powerhouse.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">{pageCopy.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to={`/services/${categoryPageSlug(platform.category.key)}`} variant="ghost">
              Explore Paid Media
            </Button>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[700px]" aria-hidden="true">
          <div className="chatgpt-hero-window">
            <div className="chatgpt-hero-top">
              <span />
              <span />
              <span />
              <em>ChatGPT Ads</em>
            </div>
            <div className="chatgpt-hero-query">
              <span>performance marketing agency</span>
            </div>
            <div className="chatgpt-hero-answer">
              <div />
              <div />
              <div />
            </div>
            <div className="chatgpt-hero-ad">
              <div className="chatgpt-hero-adtag">
                <b>Sponsored</b>
                <span>ZERVV · zervv.com › Paid Media</span>
              </div>
              <h2>A clear strategy for AI-led discovery</h2>
              <p>Connect audience needs, useful messaging and campaign measurement.</p>
              <ul>
                <li>Audience and intent planning</li>
                <li>Useful, relevant messaging</li>
                <li>Clear campaign measurement</li>
                <li>Built around your business goals</li>
              </ul>
            </div>
            <div className="chatgpt-hero-kpis">
              <div>
                <small>Reach</small>
                <strong>+38%</strong>
                <svg viewBox="0 0 100 22"><path d="M2 18 L25 14 L50 15 L75 8 L98 3" /></svg>
              </div>
              <div>
                <small>Conversions</small>
                <strong>+24%</strong>
                <svg viewBox="0 0 100 22"><path d="M2 19 L25 16 L50 12 L75 9 L98 4" /></svg>
              </div>
              <div>
                <small>Cost per lead</small>
                <strong>-19%</strong>
                <svg viewBox="0 0 100 22"><path d="M2 4 L25 8 L50 10 L75 15 L98 19" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TikTokAdsHero({ platform }: { platform: Platform }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(780px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10 lg:pb-20">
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
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Turn TikTok attention into <span className="text-volt">real growth.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            Creative, targeted, performance-driven TikTok campaigns that connect the scroll to your business goals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Get started</Button>
            <Button to="/contact" variant="ghost">Book a strategy call</Button>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[460px] py-8 sm:py-12" role="img" aria-label="TikTok-style campaign preview showing a sponsored video and engagement actions">
          <span className="absolute left-0 top-[15%] z-20 rounded-full bg-volt px-4 py-2 text-xs font-semibold text-ink shadow-lg sm:-left-3 sm:text-sm">Discovered</span>
          <span className="absolute right-0 top-[43%] z-20 rounded-full bg-aqua px-4 py-2 text-xs font-semibold text-ink shadow-lg sm:-right-2 sm:text-sm">Added to cart</span>
          <span className="absolute bottom-[13%] left-1 z-20 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-lg sm:left-0 sm:text-sm">New lead</span>

          <div className="relative mx-auto h-[450px] w-[min(74vw,270px)] rounded-[2.8rem] border-[7px] border-[#172627] bg-[#070d0d] p-[5px] shadow-[0_35px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/20 sm:h-[500px] sm:w-[290px]">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-deep">
              <div className="flex h-11 shrink-0 items-center justify-between px-5 pt-1 text-[0.65rem] font-semibold">
                <span>9:41</span>
                <span className="h-4 w-20 rounded-full bg-black" aria-hidden="true" />
                <span className="text-xs">•••</span>
              </div>
              <div className="flex shrink-0 justify-center gap-5 py-2 text-[0.65rem] font-semibold text-white/55">
                <span>Following</span><span className="border-b-2 border-volt pb-1 text-white">For You</span>
              </div>
              <div className="tiktok-feed-window relative min-h-0 flex-1">
                <div className="tiktok-feed-track">
                  {[
                    { eyebrow: "Make your next move", title: "A better way to grow.", caption: "Stories and offers made for the people you want to reach.", background: "bg-gradient-to-br from-deep via-[#14515a] to-ink" },
                    { eyebrow: "Built around you", title: "Find your next favorite.", caption: "Show up with a message that feels made for your audience.", background: "bg-gradient-to-br from-[#14636a] via-deep to-ink" },
                    { eyebrow: "Make your next move", title: "A better way to grow.", caption: "Stories and offers made for the people you want to reach.", background: "bg-gradient-to-br from-deep via-[#14515a] to-ink" },
                    { eyebrow: "Make your next move", title: "A better way to grow.", caption: "Stories and offers made for the people you want to reach.", background: "bg-gradient-to-br from-deep via-[#14515a] to-ink" },
                  ].map((slide, index) => (
                    <div className={`tiktok-feed-slide ${slide.background}`} key={`${slide.title}-${index}`}>
                      <div className="absolute -right-12 top-12 h-52 w-52 rounded-full border-[26px] border-volt/70" aria-hidden="true" />
                      <div className="absolute -left-14 top-24 h-40 w-40 rounded-full bg-aqua/30 blur-2xl" aria-hidden="true" />
                      <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-aqua backdrop-blur">
                        Sponsored story
                      </div>
                      <div className="relative z-10 mb-auto mt-20 max-w-[190px] px-4">
                        <p className="font-label text-[0.6rem] uppercase tracking-[0.2em] text-volt">{slide.eyebrow}</p>
                        <p className="mt-2 font-display text-3xl font-semibold leading-tight text-white">{slide.title}</p>
                        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-volt px-3 py-2 text-[0.65rem] font-semibold text-ink">
                          Discover more <ArrowUpRight size={13} />
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 z-10 max-w-[185px] text-white">
                        <p className="text-xs font-semibold">@yourbrand · Sponsored</p>
                        <p className="mt-1 text-[0.62rem] leading-relaxed text-white/75">{slide.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-24 right-3 z-10 flex flex-col items-center gap-4 text-white">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur"><Heart size={17} fill="currentColor" /></span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur"><MessageCircle size={17} /></span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur"><Bookmark size={16} /></span>
                </div>
              </div>
              <div className="flex h-11 shrink-0 items-center justify-around border-t border-white/10 bg-ink text-[0.55rem] text-white/65">
                <span>Home</span><span>Discover</span><span className="grid h-6 w-7 place-items-center rounded-md border border-white/60 text-sm text-white">+</span><span>Inbox</span><span>Profile</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TikTokAdsSections() {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">Your next customers are already scrolling.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger>
            {TIKTOK_GOALS.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className={`flex min-h-[230px] flex-col justify-between rounded-[24px] p-7 text-ink sm:p-8 ${index === 0 ? "bg-ink text-white" : index === 1 ? "bg-mint" : "bg-aqua"}`}>
                <Icon size={34} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="text-2xl">{title}</h3>
                  <p className={`mt-2 max-w-sm leading-relaxed ${index === 0 ? "text-aqua/75" : "text-deep/70"}`}>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lavender py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow text-deep/55">A repeatable growth process</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">Creative that captures attention.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {TIKTOK_PROCESS.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-[24px] border border-ink/5 bg-white p-6 sm:p-7">
                <span className={`grid h-14 w-14 place-items-center rounded-full ${index === 0 ? "bg-volt" : index === 1 ? "bg-aqua" : index === 2 ? "bg-mint" : "bg-deep text-volt"}`}>
                  <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-6 font-label text-xs text-deep/45">0{index + 1}</p>
                <h3 className="mt-2 text-xl text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05]">The right format for every goal.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-aqua/70">We match each campaign objective with the format, message and next step that make sense for your audience.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {TIKTOK_FORMATS.map(({ icon: Icon, kind, title, description, label, tone }) => (
              <article key={title} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <div className="relative mx-auto mb-6 aspect-[0.68] max-w-[190px] overflow-hidden rounded-[24px] border-[5px] border-[#192725] bg-deep p-1.5 shadow-xl">
                  <div className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] bg-gradient-to-br ${tone} p-3`}>
                    <span className="self-start rounded-full bg-black/35 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-wide text-white">{label}</span>
                    <div className={`tiktok-format-scene tiktok-format-scene--${kind} relative grid flex-1 place-items-center`}>
                      {kind === "feed" && (
                        <>
                          <span className="tiktok-video-orb absolute h-28 w-28 rounded-full border-[14px] border-volt/70" />
                          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-ink/70 text-white"><Icon size={25} aria-hidden="true" /></span>
                          <span className="absolute bottom-3 left-0 right-0 text-center text-[0.65rem] font-semibold text-white">Made for your next move</span>
                        </>
                      )}
                      {kind === "spark" && (
                        <div className="tiktok-creator-card w-full rounded-2xl border border-white/30 bg-ink/60 p-3 text-white backdrop-blur">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-volt text-ink"><UsersRound size={20} aria-hidden="true" /></span>
                          <p className="mt-3 text-[0.62rem] font-semibold">Creator story</p>
                          <p className="mt-1 text-[0.52rem] text-white/75">Real voices. Real engagement.</p>
                          <span className="mt-3 flex items-center gap-1 text-[0.52rem] text-aqua"><Heart size={11} fill="currentColor" /> Community approved</span>
                        </div>
                      )}
                      {kind === "shopping" && (
                        <div className="tiktok-product-demo w-full rounded-2xl bg-white p-3 text-ink shadow-xl">
                          <span className="grid h-20 place-items-center rounded-xl bg-gradient-to-br from-mint to-aqua text-deep"><ShoppingCart size={34} strokeWidth={1.5} aria-hidden="true" /></span>
                          <p className="mt-3 text-[0.6rem] font-semibold">Your next favorite</p>
                          <p className="mt-1 text-[0.55rem] text-deep/65">Featured product</p>
                          <span className="mt-3 block rounded-full bg-volt px-2 py-1.5 text-center text-[0.55rem] font-semibold">Shop now</span>
                        </div>
                      )}
                      {kind === "lead" && (
                        <div className="tiktok-lead-card w-full rounded-2xl bg-white p-3 text-ink shadow-xl">
                          <p className="text-[0.62rem] font-semibold">Let’s find your fit.</p>
                          <p className="mt-1 text-[0.5rem] text-deep/65">Get a plan made for you.</p>
                          <span className="mt-3 block rounded-md border border-ink/10 px-2 py-2 text-[0.48rem] text-deep/45">Your name</span>
                          <span className="mt-2 block rounded-md border border-ink/10 px-2 py-2 text-[0.48rem] text-deep/45">Email address</span>
                          <span className="tiktok-lead-cta mt-3 block rounded-full bg-volt px-2 py-1.5 text-center text-[0.55rem] font-semibold">Get started</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <span className="block h-2 w-4/5 rounded-full bg-white/90" />
                      <span className="block h-2 w-3/5 rounded-full bg-white/55" />
                      <span className="mt-3 block rounded-full bg-volt px-3 py-2 text-center text-[0.62rem] font-semibold text-ink">Explore now</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-aqua/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-aqua py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">One team, strategy to results.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {TIKTOK_STRENGTHS.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="border-t-4 border-volt pt-5">
                <Icon size={30} strokeWidth={1.7} className="text-deep" aria-hidden="true" />
                <p className="mt-5 font-label text-xs text-deep/45">0{index + 1}</p>
                <h3 className="mt-2 text-xl text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-deep/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

type AutomationPlatformCard = { icon: LucideIcon; title: string; description: string };

type AutomationPlatformPage = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  highlights: string[];
  previewLabel: string;
  previewTrigger: string;
  previewSteps: { title: string; description: string }[];
  introEyebrow: string;
  introHeading: string;
  intro: string;
  benefitsHeading: string;
  benefits: AutomationPlatformCard[];
  setupHeading: string;
  setupSteps: AutomationPlatformCard[];
  workflowEyebrow: string;
  workflowHeading: string;
  workflows: AutomationPlatformCard[];
  partnershipEyebrow: string;
  partnershipHeading: string;
  partnership: AutomationPlatformCard[];
};

const HUBSPOT_FEATURES = [
  "Lead scoring", "Sequences", "Workflows", "Reports",
  "Forms", "Pipelines", "Tasks", "Email",
  "Chatbots", "AI content", "Integrations", "Dashboards",
];

const AUTOMATION_PLATFORM_PAGES: Record<string, AutomationPlatformPage> = {
  zapier: {
    eyebrow: "",
    title: "Connect every tool",
    accent: "with dependable automation.",
    description: "ZERVV builds Zapier automations that link your favourite tools together, so data moves on its own and tasks happen without anyone lifting a finger.",
    highlights: [],
    previewLabel: "Lead capture → next best action",
    previewTrigger: "A prospect submits a contact form",
    previewSteps: [
      { title: "Capture enquiry", description: "Website form submitted" },
      { title: "Create contact", description: "Add or update the CRM record" },
      { title: "Alert the team", description: "Notify the right lead owner" },
      { title: "Start follow-up", description: "Trigger the agreed next step" },
    ],
    introEyebrow: "Connected workflows",
    introHeading: "Less busywork. Better-connected teams.",
    intro: "When tools do not share information cleanly, work gets duplicated and opportunities get missed. Zapier connects the systems you rely on and moves each task forward with a workflow your team can understand.",
    benefitsHeading: "Make every handoff more reliable.",
    benefits: [
      { icon: Network, title: "Connect your tools", description: "Link the apps you already use without adding unnecessary complexity." },
      { icon: Zap, title: "Reduce repeat tasks", description: "Automate routine steps so your team can focus on higher-value work." },
      { icon: Database, title: "Keep records in sync", description: "Move the right information between systems with fewer manual errors." },
      { icon: Eye, title: "Know what needs attention", description: "Add clear notifications and checks around important workflow steps." },
    ],
    setupHeading: "From process map to dependable automation.",
    setupSteps: [
      { icon: Search, title: "Map the workflow", description: "Identify the trigger, key actions and intended outcome." },
      { icon: Network, title: "Connect your apps", description: "Choose the right tools and fields for each handoff." },
      { icon: Workflow, title: "Build and test", description: "Check real-world edge cases before the workflow goes live." },
      { icon: BarChart3, title: "Monitor and refine", description: "Document the setup and improve it as your process changes." },
    ],
    workflowEyebrow: "Useful automations",
    workflowHeading: "Keep routine work moving in the background.",
    workflows: [
      { icon: Target, title: "Lead routing", description: "Send new enquiries to the right owner and CRM pipeline." },
      { icon: UsersRound, title: "Client onboarding", description: "Coordinate welcome steps, tasks and internal handoffs." },
      { icon: Bell, title: "Team notifications", description: "Alert people when a lead or customer needs a response." },
      { icon: BarChart3, title: "Reporting sync", description: "Bring campaign and sales data into your reporting workflow." },
    ],
    partnershipEyebrow: "Your Zapier partner",
    partnershipHeading: "Automation that fits how you work.",
    partnership: [
      { icon: Search, title: "Process first", description: "We map the real task before choosing what to automate." },
      { icon: Workflow, title: "Built for clarity", description: "Workflows are organized and easy for your team to follow." },
      { icon: Wrench, title: "Tested handoffs", description: "Each connection is checked against the process it supports." },
      { icon: UsersRound, title: "Support included", description: "Your team gets documentation and help as needs evolve." },
    ],
  },
  hubspot: {
    eyebrow: "HubSpot · CRM and marketing",
    title: "Build a smarter customer journey",
    accent: "around one CRM.",
    description: "ZERVV configures HubSpot around your sales and marketing process, bringing customer data, campaigns and pipeline visibility together.",
    highlights: ["Connected customer data", "Sales and marketing", "Clear pipeline visibility"],
    previewLabel: "New enquiry → qualified opportunity",
    previewTrigger: "A prospect requests more information",
    previewSteps: [
      { title: "Capture the enquiry", description: "Create a complete contact record" },
      { title: "Assign an owner", description: "Route it to the right team member" },
      { title: "Plan the follow-up", description: "Set a relevant next action" },
      { title: "Track progress", description: "See activity through the pipeline" },
    ],
    introEyebrow: "One connected CRM",
    introHeading: "A clearer view of every relationship.",
    intro: "Scattered contact records and disconnected campaigns make it difficult to see what is working. A well-structured HubSpot workspace gives your team a shared view of the customer journey, from first enquiry through ongoing engagement.",
    benefitsHeading: "Bring sales and marketing into sync.",
    benefits: [
      { icon: Database, title: "Organize customer data", description: "Create a useful CRM structure that reflects your contacts and business." },
      { icon: Workflow, title: "Automate routine follow-up", description: "Use thoughtful workflows to support timely, relevant communication." },
      { icon: Eye, title: "See pipeline progress", description: "Make ownership, deal stages and next steps easy to understand." },
      { icon: BarChart3, title: "Measure meaningful activity", description: "Connect campaign and sales reporting to the outcomes you care about." },
    ],
    setupHeading: "A CRM your team can actually use.",
    setupSteps: [
      { icon: Search, title: "Audit your process", description: "Understand your lifecycle, team roles and current data." },
      { icon: Database, title: "Configure HubSpot", description: "Set up properties, pipelines and permissions to match your needs." },
      { icon: Network, title: "Connect your tools", description: "Bring the right marketing and sales systems into the workflow." },
      { icon: UsersRound, title: "Train and improve", description: "Help the team adopt the setup and refine it with real feedback." },
    ],
    workflowEyebrow: "Connected customer journeys",
    workflowHeading: "Give every new opportunity a clear next step.",
    workflows: [
      { icon: Target, title: "Lead assignment", description: "Route new contacts according to territory, interest or fit." },
      { icon: Mail, title: "Lifecycle nurture", description: "Share useful follow-up based on each contact’s stage." },
      { icon: Workflow, title: "Deal updates", description: "Keep pipeline activity and internal tasks aligned." },
      { icon: UsersRound, title: "Service handoff", description: "Give customer-facing teams the context they need." },
    ],
    partnershipEyebrow: "Your HubSpot partner",
    partnershipHeading: "A CRM setup that supports real growth.",
    partnership: [
      { icon: Database, title: "Clean foundations", description: "A thoughtful structure for data, stages and ownership." },
      { icon: Network, title: "Connected systems", description: "The right integrations for your sales and marketing stack." },
      { icon: UsersRound, title: "Team alignment", description: "Shared definitions and clear processes across departments." },
      { icon: Wrench, title: "Ongoing optimization", description: "Practical improvements as your business and data mature." },
    ],
  },
};

function HubSpotRevenueDiagram() {
  const [revenue, setRevenue] = useState(128400);
  const routes = ["M90 78L250 215", "M250 78L250 215", "M410 78L250 215", "M250 215L250 345"];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setRevenue((value) => value >= 136000 ? 128400 : value + 350);
    }, 700);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <svg viewBox="0 0 500 440" className="mx-auto w-full max-w-[560px]" role="img" aria-label="Marketing, sales and service feed one HubSpot CRM, generating tracked revenue">
      <defs>
        {routes.map((route, index) => <path id={`hubspot-route-${index}`} d={route} key={route} />)}
      </defs>
      {routes.map((route) => <path d={route} className="hubspot-route" key={route} />)}
      <circle cx="250" cy="215" r="54" className="hubspot-core-ring" />
      <circle cx="250" cy="215" r="54" className="hubspot-core" />
      <text x="250" y="216" className="hubspot-core-title">CRM</text>
      <text x="250" y="237" className="hubspot-core-subtitle">one source of truth</text>
      <g>
        <circle cx="90" cy="60" r="38" className="hubspot-node" />
        <text x="90" y="65" className="hubspot-node-label">Marketing</text>
        <circle cx="250" cy="60" r="38" className="hubspot-node" style={{ animationDelay: "1s" }} />
        <text x="250" y="65" className="hubspot-node-label">Sales</text>
        <circle cx="410" cy="60" r="38" className="hubspot-node" style={{ animationDelay: "2s" }} />
        <text x="410" y="65" className="hubspot-node-label">Service</text>
      </g>
      <rect x="150" y="345" width="200" height="72" rx="18" className="hubspot-revenue-card" />
      <text x="250" y="385" className="hubspot-revenue-value">${revenue.toLocaleString("en-US")}</text>
      <text x="250" y="404" className="hubspot-revenue-label">revenue this quarter</text>
      {routes.map((route, index) => (
        <circle key={`packet-${route}`} r={index === 3 ? 6 : 5} className={index === 3 ? "hubspot-packet hubspot-packet--green" : "hubspot-packet"}>
          <animateMotion dur={index === 3 ? "1.6s" : "2.2s"} begin={`${index * 0.6}s`} repeatCount="indefinite">
            <mpath href={`#hubspot-route-${index}`} />
          </animateMotion>
        </circle>
      ))}
    </svg>
  );
}

function HubSpotHero({ platform }: { platform: Platform }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(740px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">{platform.category.short}</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Turn HubSpot into a <span className="text-volt">revenue machine</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            ZERVV sets up, automates and optimises HubSpot so your marketing, sales and service teams work from one source of truth.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Get started</Button>
            <Button to="/contact" variant="ghost">Book a call</Button>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[620px] px-1 py-6 sm:px-4 sm:py-10">
          <HubSpotRevenueDiagram />
        </div>
      </div>
    </section>
  );
}

function HubSpotUsage() {
  const [enabledFeatures, setEnabledFeatures] = useState(3);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEnabledFeatures(HUBSPOT_FEATURES.length);
      return;
    }

    let active = true;
    let timer = 0;
    const runCycle = () => {
      setEnabledFeatures(3);
      let next = 4;
      const advance = () => {
        if (!active) return;
        setEnabledFeatures(next);
        next += 1;
        timer = window.setTimeout(next <= HUBSPOT_FEATURES.length ? advance : runCycle, next <= HUBSPOT_FEATURES.length ? 350 : 2200);
      };
      timer = window.setTimeout(advance, 1800);
    };
    runCycle();
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const percentage = Math.round((enabledFeatures / HUBSPOT_FEATURES.length) * 100);
  const label = enabledFeatures === 3 ? "Typical setup" : enabledFeatures === HUBSPOT_FEATURES.length ? "Properly configured" : "ZERVV at work";

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">Most teams use a fraction of HubSpot.</h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="font-display text-[clamp(3rem,8vw,5.5rem)] font-bold leading-none text-ink">{percentage}%</p>
            <p className="mt-2 min-h-6 font-semibold text-deep/65">{label}</p>
            <div className="mt-5 h-3.5 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-label="HubSpot features configured" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
              <span className="hubspot-usage-bar block h-full rounded-full bg-volt" style={{ width: `${percentage}%` }} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4" aria-hidden="true">
            {HUBSPOT_FEATURES.map((feature, index) => (
              <span key={feature} className={`hubspot-usage-tile rounded-xl border p-3 text-center text-xs font-semibold sm:p-4 sm:text-sm ${index < enabledFeatures ? "hubspot-usage-tile--on" : "border-ink/10 bg-white text-deep/55"}`}>
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HubSpotSections() {
  const integrations = [
    { x: 38, y: 30, label: "Website" },
    { x: 38, y: 120, label: "Forms" },
    { x: 222, y: 30, label: "Ads" },
    { x: 222, y: 120, label: "Tools" },
  ];
  const integrationPaths = ["M38 30L130 75", "M38 120L130 75", "M222 30L130 75", "M222 120L130 75"];

  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">Why HubSpot</h2>
            <p className="mt-5 text-lg leading-relaxed text-deep/75">
              HubSpot is one of the most widely used CRM platforms for growing B2B and service businesses. Many companies pay for it but use only a fraction of its features. Properly configured, it tracks every lead, automates nurturing and gives clear reporting on what drives revenue, with built-in AI tools to speed up content and sales work.
            </p>
          </div>
        </div>
      </section>

      <HubSpotUsage />

      <section className="bg-[#f4f1e8] py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05]">What we deliver</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2" data-stagger>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="hubspot-demo-panel h-44 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <div className="hubspot-migration-demo"><div><span /><span /><span /><span /></div><b>→</b><div><span /><span /><span /><span /></div></div>
              </div>
              <h3 className="mt-6 text-xl text-ink">CRM Setup &amp; Migration</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Clean data import, custom properties, deal pipelines and user permissions.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="hubspot-demo-panel h-44 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <div className="hubspot-automation-demo"><span>Lead score <b /></span><div><i>Lead</i><i>MQL</i><i>SQL</i><i>Won</i></div></div>
              </div>
              <h3 className="mt-6 text-xl text-ink">Marketing &amp; Sales Automation</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Lead scoring, nurture emails, task assignment and deal-stage workflows.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="hubspot-demo-panel h-44 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <svg viewBox="0 0 260 150" className="h-full w-full">
                  <defs>{integrationPaths.map((path, index) => <path id={`hubspot-integration-${index}`} d={path} key={path} />)}</defs>
                  {integrationPaths.map((path) => <path d={path} key={path} className="hubspot-integration-line" />)}
                  <circle cx="130" cy="75" r="30" className="hubspot-integration-core" />
                  <text x="130" y="79" className="hubspot-integration-label">AI</text>
                  {integrations.map(({ x, y, label }, index) => (
                    <g key={label}>
                      <circle cx={x} cy={y} r="22" className="hubspot-integration-node" />
                      <text x={x} y={y + 3} className="hubspot-integration-label">{label}</text>
                      <circle r="4" className="hubspot-integration-packet">
                        <animateMotion dur="1.8s" begin={`${index * 0.45}s`} repeatCount="indefinite"><mpath href={`#hubspot-integration-${index}`} /></animateMotion>
                      </circle>
                    </g>
                  ))}
                </svg>
              </div>
              <h3 className="mt-6 text-xl text-ink">AI &amp; Integrations</h3>
              <p className="mt-2 leading-relaxed text-deep/75">HubSpot&apos;s AI features plus connections with your website, forms, ads and other tools.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="hubspot-demo-panel h-44 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <div className="hubspot-dashboard-demo">
                  <div><b>$248k</b><span>pipeline value</span><b>34%</b><span>conversion</span></div>
                  <div className="hubspot-bars">
                    {["35%", "50%", "42%", "68%", "80%", "95%"].map((height) => (
                      <i key={height} style={{ "--bar-height": height } as CSSProperties} />
                    ))}
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M5 72 L24 58 L42 64 L60 38 L78 25 L96 8" /></svg>
                  </div>
                </div>
              </div>
              <h3 className="mt-6 text-xl text-ink">Dashboards &amp; Reporting</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Custom reports that show pipeline value, conversion rates and campaign ROI.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function GoHighLevelPipeline() {
  const stages = [
    { title: "Capture", name: "New enquiry", detail: "Website lead", count: "08" },
    { title: "Nurture", name: "Follow-up", detail: "AI conversation", count: "04" },
    { title: "Convert", name: "Appointment", detail: "Booked call", count: "03" },
  ];

  return (
    <div className="ghl-pipeline-board relative rounded-[24px] border border-white/10 bg-[#09272c] p-3 shadow-[0_35px_90px_-35px_rgba(0,0,0,0.8)] sm:rounded-[28px] sm:p-5" role="img" aria-label="GoHighLevel leads progressing through capture, nurture and convert stages to a booked appointment">
      <div className="ghl-pipeline-path" aria-hidden="true"><span /></div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {stages.map((stage, index) => (
          <div className="ghl-pipeline-column min-h-[220px] rounded-xl bg-ink/80 p-2 sm:min-h-[270px] sm:rounded-2xl sm:p-3" key={stage.title}>
            <div className="mb-3 flex items-center justify-between gap-1 text-[0.62rem] font-semibold text-aqua/75 sm:mb-4 sm:text-sm">
              <span className="truncate">{stage.title}</span>
              <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[0.5rem] sm:text-[0.6rem]">{stage.count}</span>
            </div>
            <div className={`ghl-pipeline-card rounded-lg border border-white/5 p-2 sm:rounded-xl sm:p-3 ${index === 0 ? "ghl-pipeline-card--one" : index === 1 ? "ghl-pipeline-card--two" : "ghl-pipeline-card--three"}`}>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-aqua/20 text-[0.45rem] font-semibold text-aqua sm:h-7 sm:w-7 sm:text-[0.55rem]">JS</span>
                <span className="min-w-0">
                  <span className="block truncate text-[0.48rem] font-semibold text-white sm:text-[0.62rem]">{stage.name}</span>
                  <span className="block truncate text-[0.42rem] text-aqua/50 sm:text-[0.52rem]">{stage.detail}</span>
                </span>
              </div>
              <span className="mt-2 block h-1 w-4/5 rounded-full bg-aqua/20" />
              <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-aqua/10" />
              <span className="mt-2 inline-flex rounded-full bg-volt/15 px-1.5 py-0.5 text-[0.42rem] font-medium text-volt sm:text-[0.5rem]">
                {index === 2 ? "Appointment" : index === 1 ? "Nurture" : "Lead captured"}
              </span>
            </div>
            {index === 0 && (
              <div className="mt-2 rounded-lg border border-white/5 bg-white/[0.03] p-2 sm:rounded-xl sm:p-3" aria-hidden="true">
                <span className="block h-1 w-3/4 rounded-full bg-white/20" />
                <span className="mt-2 block h-1 w-1/2 rounded-full bg-white/10" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="ghl-pipeline-toast absolute -bottom-4 right-3 inline-flex items-center gap-2 rounded-full bg-volt px-3 py-2 text-[0.62rem] font-semibold text-ink shadow-lg sm:right-6 sm:px-4 sm:text-sm">
        <span className="h-2 w-2 rounded-full bg-ink/60" aria-hidden="true" />
        Appointment booked
      </div>
    </div>
  );
}

function GoHighLevelHero({ platform }: { platform: Platform }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(740px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">{platform.category.short}</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <p className="eyebrow text-aqua/70">GoHighLevel · All-in-one growth engine</p>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            One platform to capture, nurture and <span className="text-volt">convert leads</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            ZERVV sets up GoHighLevel as your all-in-one growth engine, combining CRM, automation, AI conversations and booking in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Get started</Button>
            <Button to="/contact" variant="ghost">Book a call</Button>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm font-medium text-aqua/75 sm:text-base">
            <span>Capture leads</span>
            <span>Nurture automatically</span>
            <span>Book appointments</span>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[680px] px-1 py-6 sm:px-4 sm:py-10">
          <GoHighLevelPipeline />
        </div>
      </div>
    </section>
  );
}

function GoHighLevelHub() {
  const tools = [
    { name: "Email", x: "16%", y: "26%" },
    { name: "SMS", x: "50%", y: "14%" },
    { name: "CRM", x: "84%", y: "26%" },
    { name: "Calendar", x: "16%", y: "74%" },
    { name: "Forms", x: "50%", y: "86%" },
    { name: "Chat", x: "84%", y: "74%" },
  ];

  return (
    <div className="ghl-merge-stage" role="img" aria-label="Email, SMS, CRM, calendar, forms and chat tools combine into one GoHighLevel platform">
      {tools.map(({ name, x, y }, index) => (
        <span
          key={name}
          className="ghl-merge-tool"
          style={{ "--start-x": x, "--start-y": y, animationDelay: `${index * 0.18}s` } as CSSProperties}
          aria-hidden="true"
        >
          {name}
        </span>
      ))}
      <span className="ghl-merge-core" aria-hidden="true">GoHighLevel</span>
    </div>
  );
}

function GoHighLevelSections() {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">Why GoHighLevel</h2>
            <p className="mt-5 text-lg leading-relaxed text-deep/75">
              GoHighLevel replaces a stack of separate tools with one system. It&apos;s especially strong for service businesses and agencies that rely on fast follow-up, appointment booking and repeat communication. Its built-in AI features can reply to leads, book calls and nurture contacts automatically.
            </p>
          </div>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <GoHighLevelHub />
            <div className="flex flex-wrap gap-3">
              {["Fast follow-up", "Appointment booking", "Repeat communication"].map((item, index) => (
                <span key={item} className={`rounded-full border px-5 py-2.5 text-sm font-semibold text-deep ${index === 0 ? "border-volt" : index === 1 ? "border-aqua" : "border-amber-400"}`}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1e8] py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05]">What we deliver</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3" data-stagger>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="ghl-demo-panel h-44 rounded-2xl bg-[#09272c] p-4" aria-hidden="true">
                <div className="ghl-kanban-demo"><span>New</span><span>Contacted</span><span>Booked</span><i><b /><b /><b /></i></div>
              </div>
              <h3 className="mt-6 text-xl text-ink">CRM &amp; Pipeline Automation</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Lead capture, tagging and pipelines that move contacts forward automatically.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="ghl-demo-panel h-44 rounded-2xl bg-[#09272c] p-4" aria-hidden="true">
                <div className="ghl-chat-demo"><span>SMS</span><span>Chat</span><span>Social</span><i>Do you have anything Thursday?</i><b>Yes! 2pm or 4pm?</b><i>2pm please</i><em>Appointment booked</em></div>
              </div>
              <h3 className="mt-6 text-xl text-ink">AI Conversation &amp; Booking Bots</h3>
              <p className="mt-2 leading-relaxed text-deep/75">AI that responds to SMS, chat and social messages and books appointments into your calendar.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="ghl-demo-panel h-44 rounded-2xl bg-[#09272c] p-4" aria-hidden="true">
                <div className="ghl-follow-demo"><span>Missed call <b>text-back sent</b></span><span>Appointment reminder</span><span>Email + SMS nurture</span><span>Review request <b>★★★★★</b></span></div>
              </div>
              <h3 className="mt-6 text-xl text-ink">Follow-Up Workflows</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Email and SMS nurture sequences, reminders, missed-call text-back and review requests.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function ZapierHubHero({ platform }: { platform: Platform }) {
  const nodes = [
    { x: 240, y: 55, label: "Gmail" },
    { x: 383, y: 137, label: "Sheets" },
    { x: 383, y: 303, label: "Slack" },
    { x: 240, y: 385, label: "CRM" },
    { x: 97, y: 303, label: "Payments" },
    { x: 97, y: 137, label: "Forms" },
  ];
  const routes = [
    "M240 55L240 220",
    "M383 137L240 220",
    "M383 303L240 220",
    "M240 385L240 220",
    "M97 303L240 220",
    "M97 137L240 220",
  ];

  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(740px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">{platform.category.short}</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Connect your apps. <span className="text-volt">Automate everything.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            Zapier automations that link your tools so data moves on its own.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Get started</Button>
            <Button to="/contact" variant="ghost">Book a call</Button>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[620px]">
          <div className="relative mx-auto aspect-[12/11] w-full" role="img" aria-label="Apps such as Gmail, Sheets, Slack, CRM, Payments and Forms connected through ZERVV automation">
            <svg viewBox="0 0 480 440" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                {routes.map((route, index) => <path id={`zapier-route-${index}`} d={route} key={route} />)}
              </defs>
              {routes.map((route) => <path key={route} d={route} className="zapier-hub-line" />)}
              <circle cx="240" cy="220" r="52" className="zapier-hub-ring" />
              <circle cx="240" cy="220" r="52" className="zapier-hub-core" />
              {nodes.map(({ x, y, label }, index) => (
                <g key={label}>
                  <circle cx={x} cy={y} r="36" className="zapier-hub-node zapier-hub-node--pulse" style={{ animationDelay: `${index * 2.4}s` }} />
                  <text x={x} y={y + 5} className="zapier-hub-label">{label}</text>
                </g>
              ))}
              {routes.map((route, index) => (
                <circle key={`packet-${route}`} r="5" className="zapier-hub-packet" aria-hidden="true">
                  <animateMotion dur={`${2.4 + (index % 3) * 0.25}s`} begin={`${index * 0.3}s`} repeatCount="indefinite" key="forward">
                    <mpath href={`#zapier-route-${index}`} />
                  </animateMotion>
                </circle>
              ))}
            </svg>
            <div className="pointer-events-none absolute left-1/2 top-1/2 grid h-[23.6%] w-[23.6%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" aria-hidden="true">
              <Logo variant="emblem" className="h-[54%] w-[54%] drop-shadow-[0_0_16px_rgba(31,230,7,0.28)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const ZAPIER_APPS = ["Gmail", "Google Sheets", "Slack", "CRMs", "Payment tools", "Form builders", "+ thousands more"];
const ZAPIER_EXAMPLES = [
  { message: "Hi, can I get a quote for 20 licences?", tag: "Sales", summary: "Quote request, 20 licences", color: "bg-volt" },
  { message: "My invoice shows the wrong amount.", tag: "Billing", summary: "Invoice amount dispute", color: "bg-aqua" },
  { message: "I can’t log in since the update.", tag: "Support", summary: "Login problem after update", color: "bg-mint" },
];

function ZapierAiPreview() {
  const [activeExample, setActiveExample] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActiveExample((index) => (index + 1) % ZAPIER_EXAMPLES.length), 4000);
    return () => window.clearInterval(timer);
  }, []);

  const example = ZAPIER_EXAMPLES[activeExample];
  return (
    <div className="rounded-[24px] border border-ink/10 bg-white p-5 shadow-[0_28px_70px_-42px_rgba(9,34,40,0.3)] sm:p-7" role="img" aria-label={`AI classifies an enquiry as ${example.tag}: ${example.summary}`}>
      <p className="zapier-copy-change min-h-14 text-base leading-relaxed text-ink sm:text-lg" key={`message-${activeExample}`}>
        “{example.message}”
      </p>
      <div className="mt-5 flex items-center gap-3 text-sm font-semibold text-deep/65">
        <span className="zapier-spinner h-[18px] w-[18px] rounded-full border-[3px] border-ink/10 border-t-deep" aria-hidden="true" />
        AI step running
      </div>
      <div className="mt-5 flex min-h-10 flex-wrap items-center gap-3">
        <span className={`zapier-copy-change rounded-full px-4 py-1.5 text-sm font-semibold text-ink ${example.color}`} key={`tag-${activeExample}`}>{example.tag}</span>
        <span className="zapier-copy-change text-sm text-deep/65 sm:text-base" key={`summary-${activeExample}`}>{example.summary}</span>
      </div>
    </div>
  );
}

function ZapierShowcase() {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">Why Zapier</h2>
            <p className="mt-5 text-lg leading-relaxed text-deep/75">
              Zapier connects with thousands of apps, from Gmail, Google Sheets and Slack to CRMs, payment tools and form builders. It&apos;s ideal for businesses that use several tools that don&apos;t talk to each other. With built-in AI steps, Zapier workflows can also read, summarise and sort information automatically.
            </p>
          </div>
          <h3 className="mt-10 max-w-3xl font-display text-2xl leading-tight text-ink sm:text-3xl">One Zap. Thousands of apps.</h3>
          <div className="zapier-app-marquee mt-10" aria-label={`Apps Zapier connects: ${ZAPIER_APPS.join(", ")}`}>
            <div className="zapier-app-track" aria-hidden="true">
              {[...ZAPIER_APPS, ...ZAPIER_APPS].map((app, index) => (
                <span key={`${app}-${index}`} className={`whitespace-nowrap rounded-full border border-ink/10 px-5 py-3 text-sm font-semibold sm:px-6 sm:text-base ${app.startsWith("+") ? "bg-volt text-ink" : "bg-mint/60 text-deep"}`}>{app}</span>
              ))}
            </div>
          </div>
          <div className="mt-16 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <h3 className="max-w-xl text-[clamp(1.7rem,3vw,2.7rem)] leading-tight text-ink">AI steps that read, summarise and sort.</h3>
            <ZapierAiPreview />
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1e8] py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,4rem)] leading-[1.05]">What we deliver</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="zapier-demo-panel h-40 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <div className="zapier-flow-demo">
                  <span /><span /><span /><span /><i />
                </div>
              </div>
              <h3 className="mt-6 text-xl text-ink">Multi-Step Zaps</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Workflows that move leads, orders and data between your apps instantly.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="zapier-demo-panel h-40 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <div className="zapier-ai-demo">
                  <span /><span /><div><b>Sales</b><b>Extracted</b></div><span className="zapier-ai-demo-result" />
                </div>
              </div>
              <h3 className="mt-6 text-xl text-ink">AI-Powered Workflows</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Automations that use AI to categorise enquiries, extract data and draft responses.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="zapier-demo-panel h-40 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <div className="zapier-monitor-demo"><span /><span /><span /><span /></div>
              </div>
              <h3 className="mt-6 text-xl text-ink">Reliable Setup &amp; Monitoring</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Error handling, testing and documentation so your automations keep running smoothly.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function KlaviyoInstantlyHeroVisual() {
  const outboundRoutes = ["M84 220L278 150", "M84 220L278 220", "M84 220L278 290"];
  const replyRoute = "M278 220L356 220";

  return (
    <svg className="klaviyo-instantly-lanes mx-auto w-full max-w-[500px]" viewBox="0 0 500 360" role="img" aria-label="Instantly sends personalized campaigns to prospects, generates replies and books meetings">
      <defs>
        {outboundRoutes.map((route, index) => <path id={`kli-outbound-route-${index}`} d={route} key={route} />)}
        <path id="kli-reply-route" d={replyRoute} />
      </defs>
      {outboundRoutes.map((route) => <path className="klaviyo-instantly-line" d={route} key={route} />)}
      <circle className="klaviyo-instantly-send" cx="84" cy="220" r="34" />
      <text className="klaviyo-instantly-send-label" x="84" y="224">Campaign</text>
      {[150, 220, 290].map((y) => (
        <g key={y}>
          <circle className="klaviyo-instantly-node" cx="278" cy={y} r="30" />
          <text className="klaviyo-instantly-node-label" x="278" y={y + 4}>Prospect</text>
        </g>
      ))}
      {outboundRoutes.map((route, index) => (
        <circle key={`outbound-packet-${route}`} r="5" className="klaviyo-instantly-outbound-packet">
          <animateMotion dur="4s" begin={`${index * 0.25}s`} repeatCount="indefinite">
            <mpath href={`#kli-outbound-route-${index}`} />
          </animateMotion>
        </circle>
      ))}
      <path className="klaviyo-instantly-line" d={replyRoute} />
      <circle r="5" className="klaviyo-instantly-reply-packet">
        <animateMotion dur="3s" begin="1.5s" repeatCount="indefinite"><mpath href="#kli-reply-route" /></animateMotion>
      </circle>
      <rect className="klaviyo-instantly-meeting" x="356" y="202" width="132" height="36" rx="18" />
      <text className="klaviyo-instantly-meeting-label" x="422" y="224">Meeting booked</text>
    </svg>
  );
}

function KlaviyoInstantlyHero({ platform }: { platform: Platform }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(740px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">{platform.category.short}</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            Automated email that drives <span className="text-volt">sales and pipeline</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
            ZERVV uses Klaviyo for e-commerce email and SMS marketing and Instantly for B2B cold outreach, so the right message reaches the right person at the right time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Get started</Button>
            <Button to="/contact" variant="ghost">Book a call</Button>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[620px] px-1 py-6 sm:px-4 sm:py-10">
          <KlaviyoInstantlyHeroVisual />
        </div>
      </div>
    </section>
  );
}

function KlaviyoInstantlyReportDemo() {
  const [metrics, setMetrics] = useState({ opens: 975, replies: 27, meetings: 8 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const timer = window.setInterval(() => {
      tick += 1;
      setMetrics((current) => {
        const opens = current.opens + 12 + (tick % 17);
        if (opens >= 9000) return { opens: 975, replies: 27, meetings: 8 };
        return {
          opens,
          replies: current.replies + (tick % 3 === 0 ? 1 : 0),
          meetings: current.meetings + (tick % 8 === 0 ? 1 : 0),
        };
      });
    }, 600);
    return () => window.clearInterval(timer);
  }, []);

  const reportMetrics = [
    { key: "opens", label: "opens", color: "text-aqua" },
    { key: "replies", label: "replies", color: "text-volt" },
    { key: "meetings", label: "meetings", color: "text-mint" },
  ] as const;

  return (
    <div className="klaviyo-instantly-report-demo grid min-h-40 grid-cols-3 items-center gap-2 rounded-2xl bg-[#09272c] p-4 text-center" role="img" aria-label="Illustrative email campaign metrics for opens, replies and meetings">
      {reportMetrics.map(({ key, label, color }) => (
        <div key={key} className="rounded-xl bg-white/[0.05] p-3">
          <span className={`block font-display text-xl font-extrabold tabular-nums sm:text-2xl ${color}`}>{metrics[key].toLocaleString("en-US")}</span>
          <span className="text-xs font-semibold text-aqua/70">{label}</span>
        </div>
      ))}
    </div>
  );
}

function KlaviyoInstantlySections() {
  const flows = ["Welcome series", "Abandoned cart", "Browse abandonment", "Post-purchase", "Win-back"];
  const setups = ["Domain", "Inboxes", "Warm-up", "Lead lists", "Sequences"];
  const stages = ["Browser", "Cart", "Buyer", "Repeat"];
  const [repeatBuyers, setRepeatBuyers] = useState(0);
  const [emailsSent, setEmailsSent] = useState(12480);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRepeatBuyers(57);
      setEmailsSent(13618);
      return;
    }

    const repeatTimer = window.setInterval(() => {
      setRepeatBuyers((current) => (current + 1) % 60);
    }, 500);
    const sentTimer = window.setInterval(() => {
      setEmailsSent((current) => current + 8 + Math.floor(Math.random() * 25));
    }, 500);

    return () => {
      window.clearInterval(repeatTimer);
      window.clearInterval(sentTimer);
    };
  }, []);

  const segmentDots = [
    { color: "#dff2f5", x0: 5, y0: 10, x1: 7, y1: 27 },
    { color: "#1fe607", x0: 25, y0: 72, x1: 13, y1: 34 },
    { color: "#dff2f5", x0: 76, y0: 12, x1: 18, y1: 30 },
    { color: "#1fe607", x0: 86, y0: 70, x1: 11, y1: 39 },
    { color: "#dff2f5", x0: 41, y0: 18, x1: 16, y1: 25 },
    { color: "#1fe607", x0: 8, y0: 59, x1: 45, y1: 64 },
    { color: "#dff2f5", x0: 31, y0: 8, x1: 49, y1: 70 },
    { color: "#1fe607", x0: 67, y0: 76, x1: 53, y1: 62 },
    { color: "#dff2f5", x0: 92, y0: 45, x1: 47, y1: 75 },
    { color: "#1fe607", x0: 56, y0: 35, x1: 51, y1: 67 },
    { color: "#dff2f5", x0: 18, y0: 26, x1: 80, y1: 29 },
    { color: "#1fe607", x0: 37, y0: 83, x1: 85, y1: 35 },
    { color: "#dff2f5", x0: 62, y0: 14, x1: 89, y1: 27 },
    { color: "#1fe607", x0: 82, y0: 57, x1: 84, y1: 39 },
    { color: "#dff2f5", x0: 48, y0: 78, x1: 88, y1: 33 },
  ];
  type SegmentDotStyle = CSSProperties & {
    "--x0": string;
    "--y0": string;
    "--x1": string;
    "--y1": string;
    "--dot-color": string;
    "--dot-delay": string;
  };

  return (
    <>
      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.05]">Two tools. Two kinds of growth.</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <h3 className="text-2xl">Klaviyo</h3>
              <p className="mt-4 leading-relaxed text-aqua/70">
                Klaviyo is built for online stores. It connects to Shopify and other platforms and uses customer behaviour and AI-driven predictions to send personalised emails and SMS that turn browsers into repeat buyers.
              </p>
              <div className="mt-6 rounded-2xl bg-[#09272c] p-5 text-white" aria-hidden="true">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-aqua">
                  <span className="h-2 w-2 rounded-full bg-volt motion-safe:animate-pulse" />
                  Store connected
                </span>
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {stages.map((stage, index) => (
                    <span key={stage} className="klaviyo-instantly-stage min-w-0 rounded-full px-1.5 py-2 text-center text-[0.68rem] font-semibold sm:px-3 sm:text-xs" style={{ animationDelay: `${index * 1}s` }}>{stage}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-aqua">+ {repeatBuyers}</span>
                  <small className="text-xs font-semibold text-aqua/70">repeat buyers</small>
                </div>
              </div>
            </article>
            <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <h3 className="text-2xl">Instantly</h3>
              <p className="mt-4 leading-relaxed text-aqua/70">
                Instantly is built for outbound sales. It helps B2B businesses send cold email campaigns at scale while protecting deliverability, with AI that helps personalise messages and manage replies.
              </p>
              <div className="mt-6 rounded-2xl bg-[#09272c] p-5 text-white" aria-hidden="true">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-white">{emailsSent.toLocaleString("en-US")}</span>
                  <small className="text-xs font-semibold text-aqua/70">emails sent</small>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full w-[92%] rounded-full bg-volt" />
                </div>
                <p className="klaviyo-instantly-typing mt-4 whitespace-nowrap text-sm text-aqua/70">
                  Hi <mark>{"{first_name}"}</mark>, saw your team just hired...
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1e8] py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.05]">What we deliver.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="grid min-h-40 content-center gap-2 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                {flows.map((flow, index) => (
                  <div key={flow} className="flex items-center gap-3 text-sm text-aqua/70">
                    <span className="klaviyo-instantly-flow-check grid h-5 w-5 shrink-0 place-items-center rounded-full bg-volt/15 text-[0.65rem] font-bold text-volt" style={{ animationDelay: `${index * 1.1}s` }}>✓</span>
                    {flow}
                  </div>
                ))}
              </div>
              <h3 className="mt-6 text-xl text-ink">Klaviyo Flows &amp; Campaigns</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Welcome series, abandoned cart, browse abandonment, post-purchase and win-back flows, plus regular branded campaigns.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="relative min-h-40 overflow-hidden rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                {segmentDots.map((dot, index) => {
                  const style: SegmentDotStyle = {
                    "--x0": `${dot.x0}%`,
                    "--y0": `${dot.y0}%`,
                    "--x1": `${dot.x1}%`,
                    "--y1": `${dot.y1}%`,
                    "--dot-color": dot.color,
                    "--dot-delay": `${index * 0.04}s`,
                  };
                  return <i key={index} className="klaviyo-instantly-segment-dot" style={style} />;
                })}
                <span className="absolute left-[4%] top-0 z-10 text-[0.7rem] font-semibold text-aqua/70">VIPs</span>
                <span className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2 text-[0.7rem] font-semibold text-aqua/70">Browsers</span>
                <span className="absolute right-[2%] top-0 z-10 text-[0.7rem] font-semibold text-aqua/70">Lapsed</span>
              </div>
              <h3 className="mt-6 text-xl text-ink">Segmentation &amp; Personalisation</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Audiences built on purchase history and behaviour for more relevant messages.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <div className="klaviyo-instantly-setup-list grid min-h-40 content-center gap-2 rounded-2xl bg-[#09272c] p-5" aria-hidden="true">
                <span className="klaviyo-instantly-setup-route">
                  <span className="klaviyo-instantly-setup-traveler" />
                </span>
                {setups.map((step, index) => (
                  <div key={step} className="relative flex min-h-6 items-center gap-3 text-sm text-aqua/70">
                    <span className={`klaviyo-instantly-setup-node ${index === 0 ? "klaviyo-instantly-setup-node--idle" : ""}`} />
                    {step}
                    {step === "Warm-up" && (
                      <span className="klaviyo-instantly-warmup-track" aria-hidden="true">
                        <span className="klaviyo-instantly-warmup-fill" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <h3 className="mt-6 text-xl text-ink">Instantly Outreach Setup</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Domain and inbox setup, warm-up, lead lists and personalised cold email sequences.</p>
            </article>
            <article className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <KlaviyoInstantlyReportDemo />
              <h3 className="mt-6 text-xl text-ink">Reply Handling &amp; Reporting</h3>
              <p className="mt-2 leading-relaxed text-deep/75">Reply tracking, lead hand-off to your CRM and clear reporting on opens, replies and booked meetings.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function AutomationToolHero({ platform, page }: { platform: Platform; page: AutomationPlatformPage }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(740px,calc(100svh-76px))] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-20">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
            <Link to="/" className="ulink hover:text-white">Home</Link>
            <span className="text-white/30">/</span>
            <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">{platform.category.short}</Link>
            <span className="text-white/30">/</span>
            <span className="text-volt">{platform.name}</span>
          </nav>
          <p className="eyebrow text-aqua/70">{page.eyebrow}</p>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
            {page.title} <span className="text-volt">{page.accent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-aqua/75 sm:text-xl">{page.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="volt">Free Strategy Call</Button>
            <Button to={`/services/${categoryPageSlug(platform.category.key)}`} variant="ghost">Explore AI &amp; Automation</Button>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm font-medium text-aqua/75 sm:text-base">
            {page.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[680px]">
          <div className="rounded-[24px] border border-white/10 bg-[#09272c] p-4 shadow-[0_35px_90px_-35px_rgba(0,0,0,0.8)] sm:rounded-[28px] sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="rounded-full bg-volt/15 px-3 py-1 text-[0.6rem] font-semibold tracking-[0.12em] text-volt sm:text-xs">WORKFLOW PREVIEW</span>
              </div>
              <p className="mt-5 text-sm font-semibold text-aqua/75 sm:text-base">{page.previewLabel}</p>
              <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <p className="text-[0.6rem] font-semibold tracking-[0.12em] text-aqua/50 sm:text-xs">TRIGGER</p>
                <p className="mt-2 text-sm leading-relaxed text-white sm:text-base">{page.previewTrigger}</p>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {page.previewSteps.map((step, index) => (
                  <article key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3">
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${index % 2 === 0 ? "bg-volt text-ink" : "bg-aqua text-deep"}`}>
                        {index + 1}
                      </span>
                      <h2 className="text-sm font-semibold text-white">{step.title}</h2>
                    </div>
                    <p className="mt-3 pl-11 text-xs leading-relaxed text-aqua/65 sm:text-sm">{step.description}</p>
                  </article>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-full bg-volt/10 px-4 py-2 text-xs font-medium text-volt sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
                Designed around your workflow
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AutomationPlatformSections({ platform, page }: { platform: Platform; page: AutomationPlatformPage }) {
  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow text-deep/55">{page.introEyebrow}</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">{page.introHeading}</h2>
            <p className="mt-6 text-lg leading-relaxed text-deep/70">{page.intro}</p>
          </div>
        </div>
      </section>

      <section className="bg-lavender py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow text-deep/55">{platform.name} capabilities</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">{page.benefitsHeading}</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {page.benefits.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-[24px] border border-ink/5 bg-white p-6 sm:p-7">
                <span className={`grid h-14 w-14 place-items-center rounded-full ${index === 0 ? "bg-volt" : index === 1 ? "bg-aqua" : index === 2 ? "bg-mint" : "bg-deep text-volt"}`}>
                  <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-deep/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow text-deep/55">A practical implementation path</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">{page.setupHeading}</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {page.setupSteps.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-[24px] border border-ink/10 bg-white p-6 text-center sm:p-7">
                <span className={`mx-auto grid h-14 w-14 place-items-center rounded-full ${index === 0 ? "bg-volt" : index === 1 ? "bg-aqua" : index === 2 ? "bg-mint" : "bg-deep text-volt"}`}>
                  <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-5 font-label text-xs text-deep/45">STEP 0{index + 1}</p>
                <h3 className="mt-2 text-xl text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-deep/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow text-aqua/60">{page.workflowEyebrow}</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05]">{page.workflowHeading}</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {page.workflows.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5 text-center sm:p-6">
                <span className={`mx-auto grid h-14 w-14 place-items-center rounded-full ${index % 2 === 0 ? "bg-volt text-ink" : "bg-aqua text-deep"}`}>
                  <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-aqua/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-aqua py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow text-deep/60">{page.partnershipEyebrow}</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">{page.partnershipHeading}</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {page.partnership.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-[22px] border border-deep/10 bg-white/75 p-6">
                <span className={`grid h-12 w-12 place-items-center rounded-full ${index % 2 === 0 ? "bg-volt" : "bg-mint"}`}>
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function PlatformDetail({ platform }: { platform: Platform }) {
  const pageCopy = PLATFORM_PAGE_COPY[platform.slug];
  const automationPage = platform.category.key === "automation"
    ? AUTOMATION_PLATFORM_PAGES[platform.slug]
    : undefined;
  const isKlaviyoInstantly = platform.slug === "klaviyo-instantly";
  const isGoHighLevel = platform.slug === "automation-go-high-level" || platform.slug === "gohighlevel";
  const webToolContent = platform.category.key === "creative"
    ? platform.category.toolOptions?.find((option) => platformSlug(option.name) === platform.slug)
    : undefined;
  const designToolContent = platform.category.key === "graphic"
    ? platform.category.toolOptions?.find((option) => platformSlug(option.name) === platform.slug)
    : undefined;

  useSeo(
    `${platform.name} Services`,
    `${platform.category.description} Explore related ${platform.category.name.toLowerCase()} services from ZERVV.`,
  );

  return (
    <>
      {platform.slug === "google-ads" ? (
        <GoogleAdsHero platform={platform} />
      ) : platform.slug === "meta-ads" ? (
        <MetaAdsHero platform={platform} />
      ) : platform.slug === "chatgpt-ads" ? (
        <ChatGPTAdsHero platform={platform} />
      ) : platform.slug === "linkedin-ads" ? (
        <LinkedInAdsHero platform={platform} />
      ) : platform.slug === "tiktok-ads" ? (
        <TikTokAdsHero platform={platform} />
      ) : isKlaviyoInstantly ? (
        <KlaviyoInstantlyHero platform={platform} />
      ) : isGoHighLevel ? (
        <GoHighLevelHero platform={platform} />
      ) : platform.slug === "zapier" ? (
        <ZapierHubHero platform={platform} />
      ) : platform.slug === "hubspot" ? (
        <HubSpotHero platform={platform} />
      ) : webToolContent ? (
        <section className="grain relative isolate overflow-hidden bg-ink text-white">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
          <div className={`relative mx-auto grid max-w-[1440px] items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-20 ${platform.slug === "custom-code" || platform.slug === "wordpress" ? "min-h-[calc(100svh-76px)] gap-8 lg:grid-cols-[0.9fr_1.1fr]" : "min-h-[min(740px,calc(100svh-76px))]"}`}>
            <div className={`relative z-10 ${platform.slug === "custom-code" || platform.slug === "wordpress" ? "max-w-3xl" : "max-w-4xl"}`}>
              <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
                <Link to="/" className="ulink hover:text-white">Home</Link>
                <span className="text-white/30">/</span>
                <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">
                  {platform.slug === "custom-code" || platform.slug === "wordpress" ? "Web" : platform.category.short}
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-volt">{platform.name}</span>
              </nav>
              <h1 className={`mt-6 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em] ${platform.slug === "custom-code" || platform.slug === "wordpress" ? "max-w-[620px]" : "max-w-4xl"}`}>
                {webToolContent.tagline}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
                {webToolContent.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="volt">Free Strategy Call</Button>
                <Button to={`/services/${categoryPageSlug(platform.category.key)}`} variant="ghost">Explore Web services</Button>
              </div>
            </div>
            {platform.slug === "custom-code" && (
              <div className="relative z-10 flex min-h-[350px] items-center justify-center sm:min-h-[420px] lg:min-h-[min(58svh,560px)]" data-img-reveal="up">
                <CustomCodeHeroAnimation />
              </div>
            )}
            {platform.slug === "wordpress" && (
              <div className="relative z-10 mx-auto w-full max-w-[820px] lg:-mr-8 xl:-mr-12" data-img-reveal="right">
                <img
                  src={wordpressCreativeSuite}
                  alt="WordPress website editing and responsive design illustration"
                  className="h-auto w-full scale-[1.08] object-contain"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            )}
          </div>
        </section>
      ) : designToolContent ? (
        <section className="grain relative isolate overflow-hidden bg-ink text-white">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-36 -top-40 h-[620px] w-[620px] rounded-full bg-volt/10 blur-[160px]" aria-hidden="true" />
          <div className={`relative mx-auto grid min-h-[min(740px,calc(100svh-76px))] max-w-[1440px] items-center gap-8 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-20 ${platform.slug === "affinity" || platform.slug === "adobe-photoshop" || platform.slug === "adobe-illustrator" || platform.slug === "figma" || platform.slug === "canva" ? "lg:grid-cols-[0.82fr_1.18fr]" : ""}`}>
            <div className="relative z-10 max-w-4xl">
              <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-aqua/70">
                <Link to="/" className="ulink hover:text-white">Home</Link>
                <span className="text-white/30">/</span>
                <Link to={`/services/${categoryPageSlug(platform.category.key)}`} className="ulink hover:text-white">
                  Services
                </Link>
              </nav>
              <h1 className="mt-6 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em] max-w-4xl">
                {designToolContent.tagline}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-aqua/75 sm:text-xl">
                {platform.category.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="volt">Free Strategy Call</Button>
                <Button to={`/services/${categoryPageSlug(platform.category.key)}`} variant="ghost">Explore Graphic Design services</Button>
              </div>
            </div>
            {platform.slug === "affinity" && (
              <div className="relative z-10 mx-auto w-full max-w-[760px] px-2 sm:px-4" data-img-reveal="right">
                <img
                  src={affinityCreativeSuite}
                  alt="Affinity creative suite illustration"
                  className="block h-auto w-full object-contain"
                  loading="eager"
                />
              </div>
            )}
            {platform.slug === "adobe-photoshop" && (
              <div className="relative z-10 mx-auto w-full max-w-[760px] px-2 sm:px-4" data-img-reveal="right">
                <img
                  src={adobePhotoshopCreativeSuite}
                  alt="Adobe Photoshop creative design illustration"
                  className="block h-auto w-full object-contain"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            )}
            {platform.slug === "adobe-illustrator" && (
              <div className="relative z-10 mx-auto w-full max-w-[760px] px-2 sm:px-4" data-img-reveal="right">
                <img
                  src={adobeIllustratorCreativeSuite}
                  alt="Adobe Illustrator vector design illustration"
                  className="block h-auto w-full object-contain"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            )}
            {platform.slug === "figma" && (
              <div className="relative z-10 mx-auto w-full max-w-[760px] px-2 sm:px-4" data-img-reveal="right">
                <img
                  src={figmaCreativeSuite}
                  alt="Figma collaborative design illustration"
                  className="block h-auto w-full object-contain"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            )}
            {platform.slug === "canva" && (
              <div className="relative z-10 mx-auto w-full max-w-[760px] px-2 sm:px-4" data-img-reveal="right">
                <img
                  src={canvaCreativeSuite}
                  alt="Canva design platform illustration"
                  className="block h-auto w-full object-contain"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            )}
          </div>
        </section>
      ) : automationPage ? (
        <AutomationToolHero platform={platform} page={automationPage} />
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
              {pageCopy.eyebrow && <p className="eyebrow text-aqua/70">{pageCopy.eyebrow}</p>}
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
          eyebrow={platform.category.key === "graphic" ? undefined : `${platform.category.name} platform`}
          title={platform.name}
          text={platform.category.description}
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Services", to: `/services/${categoryPageSlug(platform.category.key)}` },
            { label: platform.name },
          ]}
        />
      )}

      {webToolContent && (
        <section className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 text-left sm:px-8 lg:px-10">
            <div className="max-w-[820px]">
              <h2 className="max-w-4xl font-display text-3xl leading-tight text-ink sm:text-4xl">
                {webToolContent.whyHeading}
              </h2>
              <p className="mt-5 max-w-4xl text-lg leading-relaxed text-deep/75">
                {webToolContent.why}
              </p>

              <div className="mt-10 text-left">
                <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">What we deliver</h3>
                <ul className="mt-5 space-y-4">
                  {webToolContent.deliverables.map((item) => (
                    <li key={item.title} className="leading-relaxed text-deep/80">
                      <strong className="text-[20px] font-semibold text-ink">{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {platform.slug === "zapier" && <ZapierShowcase />}
      {platform.slug === "hubspot" && <HubSpotSections />}
      {isKlaviyoInstantly && <KlaviyoInstantlySections />}

      {designToolContent && (
        <section className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-ink sm:text-4xl">
              {designToolContent.tagline}
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-deep/75">{designToolContent.description}</p>

            <div className="mt-10 rounded-[24px] bg-mint p-6 sm:p-9">
              <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{designToolContent.whyHeading}</h3>
              <p className="mt-4 leading-relaxed text-deep/75">{designToolContent.why}</p>

              <h3 className="mt-9 font-display text-2xl leading-tight text-ink sm:text-3xl">What we deliver</h3>
              <ul className="mt-4 space-y-3">
                {designToolContent.deliverables.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 leading-relaxed text-deep/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                    <span><strong className="font-semibold text-ink">{item.title}:</strong> {item.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {platform.slug === "meta-ads" && (
        <PaidMediaCreativeReel
          title="Creative is the only thing that matters"
          description="AI delivery decides who sees your ad. The creative decides whether it works. Only brands that produce and test at volume win this game."
          stories={META_AD_CREATIVES}
        />
      )}
      {platform.slug === "linkedin-ads" && <LinkedInAudienceStats />}
      {platform.slug === "linkedin-ads" && <LinkedInGrowthSection />}
      {platform.category.key === "performance" && (
        <PaidMediaTrustSection
          monochromeLogos={["chatgpt-ads", "linkedin-ads", "google-ads", "meta-ads", "tiktok-ads"].includes(platform.slug)}
          additionalLogos={
            ["chatgpt-ads", "linkedin-ads", "google-ads", "meta-ads", "tiktok-ads"].includes(platform.slug)
              ? PAID_MEDIA_AD_CLIENT_LOGOS
              : undefined
          }
          trustCopy={
            ["chatgpt-ads", "linkedin-ads", "tiktok-ads", "meta-ads", "google-ads"].includes(platform.slug)
              ? "zervv"
              : "mediacharge"
          }
          logoDisplay={
            ["chatgpt-ads", "tiktok-ads", "meta-ads", "google-ads"].includes(platform.slug)
              ? "image-marquee"
              : platform.slug === "linkedin-ads"
                ? "static-grid"
                : "names-marquee"
          }
        />
      )}

      {platform.slug === "meta-ads" ? (
        <MetaFounderSection />
      ) : platform.slug === "tiktok-ads" ? (
        <TikTokAdsSections />
      ) : isGoHighLevel ? (
        <GoHighLevelSections />
      ) : automationPage && platform.slug !== "zapier" && platform.slug !== "hubspot" ? (
        <AutomationPlatformSections platform={platform} page={automationPage} />
      ) : pageCopy && platform.slug !== "linkedin-ads" && platform.slug !== "chatgpt-ads" && (
        <section className="bg-white py-20 sm:py-28 lg:py-32">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10">
            <div>
              <h2 className="max-w-xl text-[clamp(2.5rem,6.5vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.035em] text-ink">
                {PLATFORM_SECTION_COPY.intelligenceTitle}
              </h2>
              <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-deep/70">
                {PLATFORM_SECTION_COPY.intelligenceText}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="dark">Free Strategy Call</Button>
                <Button to="/about?s=about-inquiry" variant="outline-dark">Get in touch</Button>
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
                what to say and where the money goes. Four drivers, all live in
                our accounts.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark">Free Strategy Call</Button>
              <Button to="/about?s=about-inquiry" variant="outline-dark">Get in touch</Button>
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

      {platform.slug !== "meta-ads" && platform.slug !== "linkedin-ads" && platform.slug !== "tiktok-ads" && pageCopy && (
        <section className="bg-aqua py-20 sm:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <h2 className="text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-ink">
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

      {platform.category.key !== "graphic" && !webToolContent && !automationPage && !isKlaviyoInstantly && !isGoHighLevel && platform.slug !== "google-ads" && platform.slug !== "meta-ads" && platform.slug !== "linkedin-ads" && platform.slug !== "tiktok-ads" && platform.slug !== "chatgpt-ads" && (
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
          showcaseItems={LINKEDIN_AD_SHOWCASE_ITEMS}
          layout="agency"
        />
      )}

      {platform.slug === "chatgpt-ads" && <ChatGPTPromptSection />}
      {["google-ads", "meta-ads", "linkedin-ads", "tiktok-ads", "chatgpt-ads"].includes(platform.slug)
        ? <PaidMediaConsultationCTA />
        : <CTASection />}
    </>
  );
}