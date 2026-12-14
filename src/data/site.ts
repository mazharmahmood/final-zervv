import { PHOTO_ARBAZ, PHOTO_AWAIS, PHOTO_USAMA } from "@/assets/team/photos";
import { FITFOODIE_BOARD, FITFOODIE_PACK } from "@/assets/Projects/images";
import srRentalsSocialMedia from "@/assets/graphic-design/08-sr-rentals-social-media.webp";
import greenhouseSocialGrid from "@/assets/graphic-design/02-greenhouse-creative-social-grid.webp";
import consultingFirmsImage from "@/assets/industries/consulting-firms.png";

export { FITFOODIE_BOARD, FITFOODIE_PACK };

export const FITFOODIE_PALETTE = [
  { name: "Fire Orange", hex: "#F45B21" },
  { name: "Hot Red", hex: "#D82B20" },
  { name: "Fresh Green", hex: "#50A72E" },
  { name: "Cream", hex: "#FFF2D9" },
  { name: "Charcoal", hex: "#252525" },
];
export const FITFOODIE_APPROACH =
  "We built a bold, cohesive identity around playful typography and food-inspired forms. The system flexes across signage, packaging, social media and business stationery while staying instantly recognizable.";
export const FITFOODIE_DELIVERABLES = [
  "Primary logo and icon",
  "Colour and typography system",
  "Packaging and menu concepts",
  "Business cards and promotional assets",
];

/* ============================================================
   ZERVV — Site content
   NOTE: Content here is derived from the existing zervv.com site.
   No clients, testimonials or performance figures have been invented.
   Stats below are the figures published on the current website.
   ============================================================ */

const px = (id: number, w = 1400, h = 900, ext = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  realEstate: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&h=600&q=85",
  villa: px(37692742),
  healthcare: px(6627929),
  clinic: px(8460095),
  ecommerce: px(7289719),
  unboxing: px(4440875),
  saas: px(36706459),
  devs: px(7988079),
  professional: px(23496897),
  strategist: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&h=1500&q=85",
  agency: px(7688336),
  education: px(5905749),
  startup: px(7414216),
  founder: px(7857551),
  analytics: px(12969403),
  dataLaptop: px(577195),
  webDesign: px(326514),
  branding: px(8101484),
  social: px(8360497),
  creator: px(8357241),
  support: px(7709250),
  operator: px(7681955),
  meeting: px(8117415),
  team: "https://images.pexels.com/photos/6224/hands-people-woman-working.jpg?auto=compress&cs=tinysrgb&fit=crop&w=1400&h=900",
  laptopSite: px(6638402, 1400, 900, "png"),
  tower: px(12982883, 900, 1300),
  night: px(34503733, 900, 1300),
  kid: px(5303542),
};

export const CONTACT = {
  // TODO: confirm the official inbox — the live site currently shows a placeholder address.
  email: "info@zervv.com",
  phone: "+92 316 6371870",
  phoneHref: "tel:+923166371870",
  // Optional: set to a form endpoint (e.g. Formspree / Make / Zapier webhook) to POST submissions.
  formEndpoint: "",
};

export const STATS = [
  { value: 358, suffix: "K", label: "Hours of work" },
  { value: 29, suffix: "+", label: "Projects done" },
  { value: 100, suffix: "%", label: "Client satisfaction" },
];

export type CategoryKey = "performance" | "creative" | "graphic" | "automation" | "seo" | "support";

export type Category = {
  key: CategoryKey;
  name: string;
  short: string;
  description: string;
  platforms: string[];
  howTo: { name: string; slug: string }[];
  image: string;
  why?: string;
  whyEyebrow?: string;
  whyHeading?: string;
  approachHeading?: string;
  offerings?: { title: string; description: string }[];
  toolsEyebrow?: string;
  toolsHeading?: string;
  toolsIntro?: string;
  toolOptions?: {
    name: string;
    tagline: string;
    description: string;
    whyHeading: string;
    why: string;
    deliverables: { title: string; description: string }[];
  }[];
  toolsNote?: string;
};

export const CATEGORIES: Category[] = [
  {
    key: "performance",
    name: "Paid Media",
    short: "Paid Media",
    description: "Campaigns, channels and lead engines engineered to turn attention into measurable revenue.",
    platforms: ["Google Ads", "Meta Ads", "LinkedIn Ads", "TikTok Ads", "ChatGPT Ads"],
    howTo: [
      { name: "Lead Generation", slug: "lead-generation" },
      { name: "Account Based Marketing", slug: "account-based-marketing" },
      { name: "Performance Marketing", slug: "paid-advertising" },
    ],
    image: IMG.analytics,
  },
  {
    key: "creative",
    name: "Web Design & Development",
    short: "Web",
    description: "ZERVV designs and builds fast, conversion-focused websites, funnels and online stores that turn visitors into leads and customers. We pick the right platform for your goals, not the one that's easiest for us.",
    platforms: ["Custom Code", "GoHighLevel", "Lovable / Webflow / AI Websites", "WordPress"],
    howTo: [
      { name: "UI/UX Design", slug: "ui-ux-design" },
      { name: "Landing Pages & Sales Funnels", slug: "landing-pages-sales-funnels" },
      { name: "E-commerce Stores", slug: "ecommerce-store" },
    ],
    image: IMG.webDesign,
    whyHeading: "Why your website matters",
    why: "Your website is often the first conversation a customer has with your brand, and they decide within seconds whether to stay. A slow, outdated or confusing site quietly loses leads every day, even when your ads and social media are working. A well-built website does the opposite: it builds trust, answers questions and guides visitors to take action.",
    approachHeading: "How we get there",
    offerings: [
      { title: "UI/UX Design", description: "User-centred layouts and interfaces that look sharp and are easy to use on every device." },
      { title: "Landing Pages & Sales Funnels", description: "Focused pages and step-by-step funnels built to capture leads and drive sales from your campaigns." },
      { title: "E-commerce Stores", description: "Online stores designed to showcase products, simplify checkout and increase order value." },
    ],
    toolsEyebrow: "Platforms & technology",
    toolsHeading: "Where we build them",
    toolsIntro: "Every business needs a different setup, so we work across the platforms that fit your budget, team and growth plans. We also use GoHighLevel for all-in-one funnels, CRM and marketing automation:",
    toolOptions: [
      {
        name: "Custom Code",
        tagline: "Websites built from scratch, without limits",
        description: "When templates and page builders hold you back, ZERVV develops fully custom websites and web apps coded around your exact requirements.",
        whyHeading: "When custom code is the right choice",
        why: "Custom development suits businesses that need unique features, complex integrations, top-tier speed or room to scale. You aren't tied to a platform's limits, monthly plugin fees or a design that looks like everyone else's. You own the code and can grow it as your business grows.",
        deliverables: [
          { title: "Modern Tech Stack", description: "Sites and web apps built with technologies like React, Next.js and Node.js, designed for speed, security and SEO." },
          { title: "Custom Features & Integrations", description: "Booking systems, client portals, dashboards, payment flows and API connections with your CRM and other tools." },
          { title: "Performance & Support", description: "Clean, documented code, fast load times, secure hosting setup and ongoing maintenance when you need it." },
        ],
      },
      {
        name: "Lovable / Webflow / AI Websites",
        tagline: "Modern websites, launched faster",
        description: "ZERVV uses Webflow, Lovable and other AI-powered tools to design and launch polished, high-performing websites in a fraction of the usual time.",
        whyHeading: "Why choose these platforms",
        why: "No-code and AI website builders have changed what's possible. Webflow gives designers pixel-level control with clean, fast code and an easy editor for your team. Lovable and other AI builders turn ideas into working sites and app prototypes in days. These tools are ideal for startups, product launches and businesses that want to move quickly without giving up quality.",
        deliverables: [
          { title: "Webflow Websites", description: "Custom-designed, responsive sites with smooth animations, CMS collections and an editor your team can update without a developer." },
          { title: "AI-Powered Builds with Lovable", description: "Rapid websites, MVPs and web app prototypes that we refine with professional design, copy and functionality." },
          { title: "Launch-Ready Setup", description: "SEO basics, analytics, forms, integrations and hosting set up so your site performs from day one." },
        ],
      },
      {
        name: "WordPress",
        tagline: "Flexible websites you can manage yourself",
        description: "ZERVV builds custom WordPress websites that are easy to update, built for SEO and ready to grow with your content and business.",
        whyHeading: "Why WordPress",
        why: "WordPress powers a large share of the web for good reason. It's flexible, SEO-friendly and backed by thousands of plugins and integrations. It's a strong fit for businesses that publish regular content, such as blogs, news, service pages or resources, and want full control without relying on a developer for every change.",
        deliverables: [
          { title: "Custom WordPress Design", description: "Unique, responsive themes built with Elementor or custom code, tailored to your brand rather than a generic template." },
          { title: "SEO & Performance", description: "Fast load times, clean structure, on-page SEO setup and security hardening to help you rank and stay protected." },
          { title: "Easy Management & Care", description: "A simple editing setup, training for your team and ongoing maintenance, backups and updates." },
        ],
      },
    ],
    toolsNote: "Not sure which is right? Book a free consultation and we'll recommend the best fit.",
  },
  {
    key: "graphic",
    name: "Graphic Design & Creative",
    short: "Graphic Design & Creative",
    description: "ZERVV creates visuals that look great and work hard: logos, brand identities, social posts, packaging, print and ads that attract attention and drive action.",
    platforms: ["Adobe Photoshop", "Adobe Illustrator", "Affinity", "Figma", "Canva"],
    howTo: [
      { name: "Branding", slug: "graphic-design-branding" },
      { name: "Social Media Design", slug: "social-media-design" },
      { name: "Brochures", slug: "brochures" },
      { name: "Advertising Creatives", slug: "advertising-creatives" },
      { name: "Logo Design", slug: "logo-design" },
      { name: "Video Editing", slug: "video-editing" },
    ],
    image: IMG.branding,
    why: "People judge a brand in seconds, and most of that judgement is visual. Inconsistent colours, low-quality graphics or a dated logo make even a great business look untrustworthy. Strong, consistent design builds recognition, signals quality and helps every ad, post and product stand out in a crowded feed or on a busy shelf.",
    offerings: [
      { title: "Branding", description: "Complete visual identities that make your business recognisable everywhere." },
      { title: "Logo Design", description: "Memorable, versatile logos that capture who you are." },
      { title: "Social Media Design", description: "Scroll-stopping posts, carousels and story graphics that grow engagement." },
      { title: "Advertising Creatives", description: "High-performing ad visuals built to win clicks and conversions." },
      { title: "Brochures", description: "Print and digital brochures that explain your offer and leave a lasting impression." },
      { title: "Video Editing", description: "Polished, platform-ready videos for social media, campaigns and brand storytelling." },
    ],
    toolsEyebrow: "Design tools",
    toolsHeading: "Where we create them",
    toolsIntro: "We use industry-standard tools to deliver professional, print-ready and platform-ready files.",
    toolOptions: [
      {
        name: "Canva",
        tagline: "Professional Canva design your team can edit",
        description: "ZERVV creates polished, on-brand designs and templates in Canva, so you get professional quality plus the freedom to make quick updates yourself.",
        whyHeading: "Why Canva",
        why: "Canva is ideal for businesses that publish content often and want their team to handle small edits without a designer. The risk is that DIY designs drift off-brand and start to look generic. We solve that by building a professional system inside Canva that keeps everything consistent.",
        deliverables: [
          { title: "Brand Kit Setup", description: "Your logos, colours and fonts loaded into Canva so every design starts on brand." },
          { title: "Custom Template Libraries", description: "Editable templates for social posts, stories, presentations, flyers and more, designed from scratch rather than reused." },
          { title: "Ready-to-Post Designs", description: "Finished graphics and content batches when you'd rather we handle it end to end." },
        ],
      },
      {
        name: "Adobe Photoshop",
        tagline: "Pixel-perfect images and visuals",
        description: "ZERVV uses Adobe Photoshop to create and perfect the images that make your brand, products and campaigns look their best.",
        whyHeading: "Why Photoshop",
        why: "Photoshop is the industry standard for photo editing and image-based design. It allows precise control over every detail, from retouching a product shot to building a complex ad composite. When your visuals need to look premium, Photoshop is where we work.",
        deliverables: [
          { title: "Photo Retouching & Editing", description: "Colour correction, skin and product retouching, background removal and clean-up." },
          { title: "Product Images for E-commerce", description: "Consistent, marketplace-ready product photos for Amazon, Shopify and other stores." },
          { title: "Composites & Ad Visuals", description: "Creative photo manipulations, banners and campaign visuals that stand out." },
          { title: "Mockups", description: "Realistic mockups for packaging, merchandise, print and screens." },
        ],
      },
      {
        name: "Adobe Illustrator",
        tagline: "Sharp vector design at any size",
        description: "ZERVV uses Adobe Illustrator to create logos, icons, illustrations and print designs that stay crisp from a business card to a billboard.",
        whyHeading: "Why Illustrator",
        why: "Illustrator creates vector graphics, which can be scaled to any size without losing quality. That makes it the right tool for logos, brand assets, packaging and anything that will be printed. It's also the format printers and sign-makers expect.",
        deliverables: [
          { title: "Logos & Brand Assets", description: "Scalable logo files, icons and brand elements in every format you need." },
          { title: "Custom Illustrations", description: "Original illustrations, infographics and characters for web, social and print." },
          { title: "Print & Packaging Artwork", description: "Brochures, labels, dielines, signage and print-ready files with correct colour modes and bleed." },
        ],
      },
      {
        name: "Affinity",
        tagline: "Professional design with Affinity",
        description: "ZERVV uses the Affinity suite to produce high-quality brand, print and digital designs with the same precision as the Adobe tools.",
        whyHeading: "Why Affinity",
        why: "Affinity covers vector design, photo editing and page layout in one professional suite. It's fast, precise and opens and exports industry-standard formats such as PSD, PDF and SVG. That gives us flexibility to work smoothly with your existing files and your printer's requirements.",
        deliverables: [
          { title: "Vector & Brand Design", description: "Logos, icons, illustrations and brand assets built for any size." },
          { title: "Photo Editing", description: "Retouching, colour correction and image compositing for web and print." },
          { title: "Layout & Publishing", description: "Brochures, catalogues, magazines and multi-page documents prepared to print standards." },
        ],
      },
      {
        name: "Figma",
        tagline: "Collaborative design, built for screens",
        description: "ZERVV uses Figma to design websites, apps, social content and digital brand systems you can review, comment on and approve in real time.",
        whyHeading: "Why Figma",
        why: "Figma runs in the browser, so you can see work in progress, leave comments directly on the design and approve changes without back-and-forth emails. It's the industry standard for digital and UI design, and its shared components keep large design projects consistent.",
        deliverables: [
          { title: "Website & App Designs", description: "Page layouts, UI screens and clickable prototypes ready for development." },
          { title: "Design Systems", description: "Reusable components, colour and type styles that keep every screen and asset on brand." },
          { title: "Digital Marketing Assets", description: "Social media graphics, ad sets and presentation designs, organised in one shared file." },
          { title: "Smooth Developer Handoff", description: "Organised files with specs and exportable assets so your developers can build exactly what was designed." },
        ],
      },
    ],
    toolsNote: "Where it helps, we hand over editable Canva templates so your team can create on-brand content on its own.",
  },
  {
    key: "automation",
    name: "AI & Automation",
    short: "AI & Automation",
    description: "ZERVV helps businesses use AI and automation to capture more leads, respond instantly and cut hours of repetitive work, so your team can focus on what actually grows the business.",
    platforms: ["Zapier", "GoHighLevel", "HubSpot", "Klaviyo / Instantly"],
    howTo: [
      { name: "AI Marketing", slug: "ai-marketing" },
      { name: "AI Automation", slug: "marketing-automation" },
      { name: "AI Agents", slug: "ai-agents" },
      { name: "Industry-specific AI", slug: "industry-specific-ai" },
    ],
    image: IMG.dataLaptop,
  },
  {
    key: "seo",
    name: "SEO & GEO",
    short: "SEO & GEO",
    description: "Organic strategies and clear analytics that improve visibility across search and AI-powered discovery.",
    platforms: ["Google Ads", "ChatGPT Ads"],
    howTo: [
      { name: "Organic Content Strategies", slug: "organic-content-strategies" },
      { name: "Campaign Localization", slug: "campaign-localization" },
    ],
    image: IMG.analytics,
  },
  {
    key: "support",
    name: "Business Support",
    short: "Business Support",
    description: "Reliable customer support, administration and operations specialists to keep your business running smoothly as you grow.",
    platforms: [],
    howTo: [
      { name: "Customer Support", slug: "customer-support" },
      { name: "Administrative Support", slug: "administrative-support" },
      { name: "Business Operations Support", slug: "business-operations-support" },
    ],
    image: IMG.support,
  },
];

export type Service = {
  slug: string;
  name: string;
  category: CategoryKey;
  tagline: string;
  description: string;
  deliverables: string[];
  image: string;
  showInCategory?: boolean;
  pageContent?: {
    whyItMatters?: string;
    deliverablesHeading?: string;
    deliverables: { title: string; description: string }[];
    process?: { title: string; description: string }[];
    howWeMeasure?: string;
    measurementHeading?: string;
    industryExamples?: { industry: string; solution: string }[];
    howWeDeliver?: string;
  };
};

export const SERVICES: Service[] = [
  // PERFORMANCE & GROWTH
  {
    slug: "account-based-marketing",
    name: "Account Based Marketing",
    category: "performance",
    tagline: "Focused campaigns for high-value target accounts.",
    description: "Account-led strategy that aligns marketing and sales around the organizations with the strongest growth potential.",
    deliverables: ["Target account selection", "Account research & segmentation", "Personalized campaign assets", "Sales and marketing alignment", "Account-level reporting"],
    image: IMG.analytics,
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    category: "performance",
    tagline: "Turn clicks into clients.",
    description: "Targeted outreach, high-intent offers and qualification flows that fill your pipeline with prospects who are ready to talk.",
    deliverables: ["Ideal customer profile research", "Lead magnets & offer design", "Multi-channel outreach campaigns", "Lead qualification & scoring", "CRM hand-off & nurturing"],
    image: IMG.meeting,
  },
  {
    slug: "paid-advertising",
    name: "Performance Marketing",
    category: "performance",
    tagline: "Grow efficiently with measurable, multi-channel campaigns.",
    description: "We plan, manage and optimize paid media across search and social—combining audience insight, creative testing, budget strategy and conversion measurement to grow efficient revenue.",
    deliverables: ["Performance strategy & channel mix", "Audience research and targeting", "Creative and landing-page testing", "Budget and bid optimization", "Conversion tracking, attribution & reporting"],
    image: IMG.dataLaptop,
  },
  // CREATIVE & DEVELOPMENT
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    category: "creative",
    tagline: "Design that people enjoy using",
    description: "ZERVV creates clean, intuitive interfaces for websites and apps, so visitors find what they need quickly and take action without friction.",
    deliverables: ["User research and wireframes", "Visual design and prototypes", "Conversion-focused layouts"],
    image: IMG.webDesign,
    pageContent: {
      whyItMatters: "Good design isn't just about looks. When navigation is confusing or buttons are hard to find, visitors leave, no matter how good your offer is. Strong UX removes those obstacles, builds trust and makes every marketing dollar work harder.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "User Research & Wireframes", description: "We map how your customers think and move through your site before a single pixel is designed." },
        { title: "Visual Design & Prototypes", description: "On-brand, mobile-first designs in Figma with clickable prototypes you can test and approve." },
        { title: "Conversion-Focused Layouts", description: "Clear hierarchy, persuasive calls to action and accessible design that turns visits into enquiries and sales." },
      ],
    },
  },
  {
    slug: "ecommerce-store",
    name: "E-commerce Store",
    category: "creative",
    tagline: "Online stores that sell around the clock",
    description: "ZERVV designs and builds e-commerce stores that showcase your products beautifully, load fast and make buying effortless.",
    deliverables: ["Store design and setup", "Smooth checkout and payments", "Growth-ready features"],
    image: IMG.ecommerce,
    pageContent: {
      whyItMatters: "Shoppers abandon carts over small things: slow pages, unclear shipping costs or a clunky checkout. Every extra step costs you sales. A well-built store removes that friction, builds confidence and encourages customers to add more to their basket and come back again.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Store Design & Setup", description: "Custom store design on Shopify, WooCommerce or a custom build, with product pages, collections and branding that match your business." },
        { title: "Smooth Checkout & Payments", description: "Simple checkout flows, payment gateways, shipping rules and mobile optimisation to reduce abandoned carts." },
        { title: "Growth-Ready Features", description: "Upsells, reviews, abandoned-cart emails, analytics and integrations with your ads and inventory tools." },
      ],
    },
  },
  {
    slug: "web-development",
    name: "Web Development",
    category: "creative",
    showInCategory: false,
    tagline: "Fast, scalable websites engineered to convert.",
    description: "Custom, responsive websites built for speed, SEO and conversion — easy for your team to manage and ready to grow with your business.",
    deliverables: ["UX strategy & wireframes", "Custom design & development", "CMS setup (WordPress, Shopify, Webflow)", "Speed & technical SEO", "Analytics & tracking setup"],
    image: IMG.webDesign,
  },
  {
    slug: "landing-pages-sales-funnels",
    name: "Landing Pages & Sales Funnels",
    category: "creative",
    tagline: "Pages built to convert, not just to look good",
    description: "ZERVV builds high-converting landing pages and sales funnels that turn your ad clicks and social traffic into leads, bookings and sales.",
    deliverables: ["Campaign landing pages", "Complete sales funnels", "Testing and tracking"],
    image: IMG.laptopSite,
    pageContent: {
      whyItMatters: "Sending paid traffic to a homepage wastes budget, because visitors get distracted and leave. A dedicated landing page keeps them focused on one offer and one action. A well-structured funnel then nurtures that interest step by step until they're ready to buy.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Campaign Landing Pages", description: "Focused pages with persuasive copy, strong visuals and clear calls to action, matched to your ads." },
        { title: "Complete Sales Funnels", description: "Opt-in pages, sales pages, upsells, order forms and thank-you pages connected into one smooth journey." },
        { title: "Testing & Tracking", description: "A/B tests, pixel and analytics setup, and CRM integration so you know exactly what converts and what to improve." },
      ],
    },
  },
  {
    slug: "graphic-design-branding",
    name: "Branding",
    category: "graphic",
    tagline: "A brand identity people remember",
    description: "ZERVV builds complete brand identities that give your business a clear, consistent look and voice across every touchpoint.",
    deliverables: [
      "Brand Strategy: We define your audience, positioning, personality and the message that sets you apart.",
      "Visual Identity: Logo suite, colour palette, typography, icons and image style that work together.",
      "Brand Guidelines: A clear brand book showing exactly how to use your identity, so every designer and team member stays on brand.",
      "Brand Collateral: Business cards, letterheads, email signatures, social media kits and templates ready to use.",
    ],
    image: IMG.branding,
    pageContent: {
      whyItMatters: "A brand is more than a logo. It's the colours, fonts, imagery and tone that customers recognise instantly. When these are consistent across your website, social media, packaging and ads, people trust you faster and remember you longer. Without a clear identity, every new design starts from scratch and your message gets diluted.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Brand Strategy", description: "We define your audience, positioning, personality and the message that sets you apart." },
        { title: "Visual Identity", description: "Logo suite, colour palette, typography, icons and image style that work together." },
        { title: "Brand Guidelines", description: "A clear brand book showing exactly how to use your identity, so every designer and team member stays on brand." },
        { title: "Brand Collateral", description: "Business cards, letterheads, email signatures, social media kits and templates ready to use." },
      ],
    },
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    category: "graphic",
    showInCategory: false,
    tagline: "Stories, copy and visuals that make campaigns perform.",
    description: "Content that educates, entertains and converts — produced to fit your voice, your audience and every channel you publish on.",
    deliverables: ["Content strategy", "Website & blog copy", "Short-form video & reels", "Email & ad copywriting", "Content repurposing"],
    image: IMG.creator,
  },
  {
    slug: "social-media-design",
    name: "Social Media Design",
    category: "graphic",
    tagline: "Posts that stop the scroll",
    description: "ZERVV designs eye-catching, on-brand social media graphics that grow engagement, followers and enquiries across Instagram, Facebook, LinkedIn and TikTok.",
    deliverables: ["Social content templates", "Post and story design", "Campaign creative", "Format and size optimization", "Brand consistency"],
    image: IMG.social,
    pageContent: {
      whyItMatters: "Social feeds move fast, and you have about a second to earn attention. Generic or inconsistent graphics get scrolled past, while a recognisable visual style builds familiarity with every post. Good social design also makes complex messages easy to understand at a glance.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Feed Posts & Carousels", description: "Single posts and swipeable carousels that educate, promote and drive saves and shares." },
        { title: "Stories & Highlights", description: "Story graphics, highlight covers and interactive templates designed for vertical viewing." },
        { title: "Profile Branding", description: "Cover images, profile visuals and a cohesive grid layout that makes your page look professional." },
        { title: "Content Templates", description: "Editable templates so you can post consistently, even between campaigns." },
      ],
    },
  },
  {
    slug: "brochures",
    name: "Brochures",
    category: "graphic",
    tagline: "Brochures that explain, persuade and get kept",
    description: "ZERVV designs print and digital brochures that present your services or products clearly and leave a professional impression long after the meeting.",
    deliverables: ["Content structure", "Editorial and visual layout", "Print and digital formats", "Brand application", "Production-ready files"],
    image: IMG.branding,
    pageContent: {
      whyItMatters: "A brochure works when you're not in the room. Whether it's handed out at an event, left with a client or sent as a PDF, it has to explain your offer, build credibility and prompt the next step. Cluttered layouts and walls of text get ignored; clear structure and strong visuals get read.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Brochure Formats", description: "Bi-fold, tri-fold, multi-page booklets, company profiles, catalogues and sales sheets." },
        { title: "Layout & Visual Storytelling", description: "Clean layouts that guide the reader from your story to your offer to a clear call to action." },
        { title: "Print & Digital Versions", description: "High-resolution print-ready files with bleed, plus lightweight interactive PDFs for email and web." },
      ],
    },
  },
  {
    slug: "advertising-creatives",
    name: "Advertising Creatives",
    category: "graphic",
    tagline: "Ad visuals built to convert",
    description: "ZERVV designs ad creatives for Meta, Google, TikTok, LinkedIn and display networks that win attention and turn impressions into clicks and sales.",
    deliverables: ["Platform-ready ad formats", "Creative variations for testing", "Campaign visual sets", "Performance-driven refreshes"],
    image: IMG.branding,
    pageContent: {
      whyItMatters: "On most ad platforms, the creative is the biggest driver of results. Targeting finds the audience, but the visual decides whether they stop and act. Ads also fatigue quickly, so brands need fresh, tested variations to keep costs down and performance up.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Platform-Ready Ads", description: "Static, carousel and animated ads sized correctly for every placement, from feeds and stories to Google display banners." },
        { title: "Creative Variations for Testing", description: "Multiple headline, visual and layout versions so you can A/B test and scale the winners." },
        { title: "Campaign Visual Sets", description: "Consistent creative sets for product launches, seasonal sales and promotions across all channels." },
        { title: "Performance-Driven Refreshes", description: "Regular new creatives based on what your ad data shows is working." },
      ],
    },
  },
  {
    slug: "logo-design",
    name: "Logo Design",
    category: "graphic",
    tagline: "A logo that captures who you are",
    description: "ZERVV designs original, memorable logos that work everywhere, from a website favicon to a storefront sign.",
    deliverables: ["Discovery and positioning", "Concept development", "Logo refinement", "Primary and secondary marks", "Brand usage guidelines"],
    image: IMG.branding,
    pageContent: {
      whyItMatters: "Your logo is the face of your brand and often the first thing people remember. A strong logo is simple, distinctive and flexible enough to look sharp in colour, black and white, and at any size. A weak or generic one makes your business blend in.",
      deliverablesHeading: "What you get",
      deliverables: [
        { title: "Logo files", description: "Primary logo, secondary versions and icon/submark." },
        { title: "Colour variations", description: "Colour, black and white variations." },
        { title: "File formats", description: "Vector files (AI, EPS, SVG, PDF) plus PNG and JPG." },
        { title: "Ownership & guidance", description: "Full ownership and a simple logo usage guide." },
      ],
      process: [
        { title: "Discovery", description: "We learn about your business, audience, competitors and the impression you want to make." },
        { title: "Concepts", description: "We sketch and design multiple original logo directions for you to review." },
        { title: "Refinement", description: "We refine your chosen concept based on your feedback until it's right." },
        { title: "Final Delivery", description: "You receive the full logo package in every format you need." },
      ],
    },
  },
  {
    slug: "video-editing",
    name: "Video Editing",
    category: "graphic",
    tagline: "Video edits built to hold attention",
    description: "ZERVV edits short-form and long-form footage into clear, engaging videos for social media, advertising and brand storytelling.",
    deliverables: ["Short-form social edits", "Promotional and ad videos", "Captions and motion graphics", "Sound and colour finishing", "Platform-ready exports"],
    image: IMG.creator,
    pageContent: {
      whyItMatters: "Strong footage only works when the story is easy to follow. Thoughtful pacing, clear sound, concise captions and platform-ready framing help viewers stay engaged and understand what to do next.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Short-Form Social Edits", description: "Reels, Shorts and TikTok videos shaped for vertical viewing, quick pacing and clear storytelling." },
        { title: "Promotional & Ad Videos", description: "Product, service and campaign edits built around one audience, message and action." },
        { title: "Captions & Motion Graphics", description: "Readable subtitles, titles and light motion graphics that support the story and work with sound off." },
        { title: "Sound & Colour Finishing", description: "Balanced audio, music and colour adjustments for a polished, consistent result." },
        { title: "Platform-Ready Exports", description: "Final videos formatted for the required channels, aspect ratios and placements." },
      ],
      process: [
        { title: "Plan the edit", description: "Confirm the audience, objective, platform, footage and creative direction." },
        { title: "Shape the story", description: "Select the strongest moments and build a clear, engaging first cut." },
        { title: "Polish & review", description: "Add captions, graphics, sound and colour, then refine the edit from your feedback." },
        { title: "Export & deliver", description: "Prepare final versions in the formats and aspect ratios your channels need." },
      ],
    },
  },
  // AI & AUTOMATION
  {
    slug: "ai-marketing",
    name: "AI Marketing",
    category: "automation",
    tagline: "ZERVV uses AI to help you produce more content, personalise every message and get better results from your ad spend, without growing your team.",
    description: "ZERVV uses AI to help you produce more content, personalise every message and get better results from your ad spend, without growing your team.",
    deliverables: [
      "AI-Assisted Content Creation",
      "Personalised Campaigns",
      "Smarter Ad Optimisation",
      "Insights & Reporting",
    ],
    image: IMG.analytics,
    pageContent: {
      whyItMatters: "Marketing teams are expected to post more, test more and personalise more than ever, often with the same resources. AI changes that equation. Used well, it speeds up content production, finds patterns in your data and tailors messages to each customer, while human strategy and creativity keep your brand voice intact.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "AI-Assisted Content Creation", description: "Faster production of social posts, blog articles, ad copy, video scripts and visuals, reviewed and refined by our team." },
        { title: "Personalised Campaigns", description: "Email, SMS and ad messages tailored to each audience segment based on behaviour and interests." },
        { title: "Smarter Ad Optimisation", description: "AI-driven bidding, audience targeting and creative testing to lower acquisition costs." },
        { title: "Insights & Reporting", description: "Automated dashboards and AI-generated summaries that show what's working and what to do next." },
      ],
    },
  },
  {
    slug: "marketing-automation",
    name: "AI Automation",
    category: "automation",
    tagline: "Connect tools and automate repeatable work with people in control.",
    description: "ZERVV maps recurring tasks across marketing and operations, then builds connected workflows with AI only where it helps. Approvals, exception paths and human handoffs stay clear.",
    deliverables: ["Workflow audit and priorities", "Workflow design", "App and CRM integrations", "AI-assisted steps and approvals", "Monitoring and handover"],
    image: IMG.dataLaptop,
    pageContent: {
      whyItMatters: "Manual copy-and-paste work and disconnected tools create delays and gaps. Thoughtful automation removes repetitive steps, improves consistency and gives teams more time for decisions and customer relationships.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Workflow audit and priorities", description: "Map repeatable tasks, handoffs and bottlenecks, then identify practical opportunities to automate." },
        { title: "Workflow design", description: "Define triggers, actions, approvals and exception paths before implementation begins." },
        { title: "App and CRM integrations", description: "Connect the tools your team uses so information moves reliably between systems." },
        { title: "AI-assisted steps and approvals", description: "Add AI to suitable tasks with clear review points and human control where needed." },
        { title: "Monitoring and handover", description: "Document the workflow, assign ownership and establish checks for errors and ongoing maintenance." },
      ],
      process: [
        { title: "Map the work", description: "Understand the current process, systems, owners and points where work slows down." },
        { title: "Design the workflow", description: "Specify triggers, data movement, approvals and routes for exceptions." },
        { title: "Build and test", description: "Configure integrations and automation, then test normal and edge-case scenarios." },
        { title: "Launch and improve", description: "Release with clear ownership, monitor performance and refine the workflow over time." },
      ],
    },
  },
  {
    slug: "ai-agents",
    name: "AI Agents",
    category: "automation",
    tagline: "A smart assistant that never clocks out",
    description: "ZERVV builds AI agents that talk to your customers, answer questions, qualify leads and book appointments 24/7 across your website, WhatsApp, social media and phone.",
    deliverables: ["Website & Chat Agents", "Lead Qualification & Booking", "Voice AI Agents", "Multi-Channel Messaging"],
    image: IMG.saas,
    pageContent: {
      whyItMatters: "Leads go cold fast. If an enquiry waits hours for a reply, it often goes to a competitor. AI agents respond in seconds, any time of day, and handle routine conversations so your team can focus on high-value calls and closing deals.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Website & Chat Agents", description: "AI chat assistants trained on your services, prices and FAQs that answer visitors accurately." },
        { title: "Lead Qualification & Booking", description: "Agents that ask the right questions, score leads and book qualified prospects directly into your calendar." },
        { title: "Voice AI Agents", description: "AI receptionists that answer calls, handle common requests and route callers to the right person." },
        { title: "Multi-Channel Messaging", description: "Agents connected to WhatsApp, Instagram, Facebook Messenger and SMS, all synced to your CRM." },
      ],
    },
  },
  {
    slug: "industry-specific-ai",
    name: "Industry-specific AI",
    category: "automation",
    tagline: "AI built around how your industry works",
    description: "ZERVV designs AI solutions tailored to the daily workflows, customers and challenges of your specific industry, not generic tools you have to bend to fit.",
    deliverables: ["Real Estate", "Healthcare", "E-commerce", "Education", "HR & Recruiting", "Professional Services & Consulting", "Logistics", "Food & Beverage"],
    image: IMG.professional,
    pageContent: {
      whyItMatters: "A real estate agency, a dental clinic and an online store all have very different customer journeys. Off-the-shelf AI often misses those details. Industry-specific AI understands your terminology, processes and customer questions, which means more accurate answers and faster results from day one.",
      deliverablesHeading: "Examples by industry",
      deliverables: [],
      industryExamples: [
        { industry: "Real Estate", solution: "Qualify buyers, answer listing questions and book viewings automatically" },
        { industry: "Healthcare", solution: "Handle appointment booking, reminders and common patient questions" },
        { industry: "E-commerce", solution: "Recommend products, recover abandoned carts and answer order queries" },
        { industry: "Education", solution: "Answer admission questions and nurture student enquiries to application" },
        { industry: "HR & Recruiting", solution: "Screen applicants, schedule interviews and update candidates" },
        { industry: "Professional Services & Consulting", solution: "Qualify enquiries, summarise calls and draft proposals" },
        { industry: "Logistics", solution: "Provide shipment updates, process quote requests and route enquiries" },
        { industry: "Food & Beverage", solution: "Take reservations, answer menu questions and manage reviews" },
      ],
      howWeDeliver: "We start with a short discovery session to understand your workflows, then design, train and test an AI solution on your own data. After launch, we monitor performance and refine it as your business grows",
    },
  },
  // SEO & GEO
  {
    slug: "organic-content-strategies",
    name: "Organic Content Strategies",
    category: "seo",
    tagline: "Content that ranks, gets cited and brings in customers",
    description: "ZERVV plans and creates content that answers your customers' real questions, earning traffic from Google, recommendations from AI tools and trust from the people reading it.",
    deliverables: ["Keyword & Question Research", "Content Strategy & Calendar", "SEO & AI-Ready Writing", "Repurposing Across Channels"],
    image: IMG.analytics,
    pageContent: {
      whyItMatters: "Publishing random blog posts doesn't grow a business. Content works when it targets what buyers actually search for and ask AI, at every stage from first research to final decision. Done consistently, organic content keeps bringing in leads month after month, without paying for every click.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Keyword & Question Research", description: "We find the searches and AI prompts your buyers use, and the gaps your competitors haven't covered." },
        { title: "Content Strategy & Calendar", description: "Topic clusters, pillar pages and a publishing plan mapped to your services and sales funnel." },
        { title: "SEO & AI-Ready Writing", description: "Clear, expert articles, service pages, FAQs and comparison guides structured so Google ranks them and AI tools can quote them." },
        { title: "Repurposing Across Channels", description: "Each piece turned into social posts, short videos and email content to extend its reach." },
      ],
      howWeMeasure: "We track rankings, organic traffic, AI citations and, most importantly, the leads and enquiries each piece of content generates, then double down on what works.",
    },
  },
  {
    slug: "campaign-localization",
    name: "Campaign Localization",
    category: "seo",
    tagline: "Speak your customers' language, in every market",
    description: "ZERVV adapts your websites, content and campaigns for each country, region and language you sell in, so every audience feels the message was made for them.",
    deliverables: ["Local Keyword & Market Research", "Website & Content Localization", "Localized Ad & Social Campaigns", "Local Search Presence"],
    image: IMG.analytics,
    pageContent: {
      whyItMatters: "Direct translation is not enough. Search habits, keywords, cultural references and buying behaviour change from market to market. A campaign that performs in one country can fall flat in another. Localized campaigns rank better in local search, appear in AI answers in that language and convert at a higher rate.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Local Keyword & Market Research", description: "We research how people in each market actually search and what they ask AI, in their own language." },
        { title: "Website & Content Localization", description: "Translated and culturally adapted pages, with correct hreflang setup and local SEO for each region." },
        { title: "Localized Ad & Social Campaigns", description: "Ad copy, creatives and social content adapted to local language, tone, holidays and trends." },
        { title: "Local Search Presence", description: "Google Business Profiles, local directories and reviews for each location you serve." },
      ],
      measurementHeading: "Built for growing brands",
      howWeMeasure: "Whether you're expanding into a new city or a new continent, we help you enter each market with a consistent brand and a message that feels local.",
    },
  },
  // BUSINESS SUPPORT
  {
    slug: "administrative-support",
    name: "Administrative Support",
    category: "support",
    tagline: "Organized, accurate, always on time.",
    description: "Reliable administrative professionals who handle the day-to-day details that keep your business running smoothly.",
    deliverables: ["Document & file management", "Data entry & reporting", "Invoicing & bookkeeping support", "Vendor coordination", "Process documentation"],
    image: IMG.professional,
    pageContent: {
      whyItMatters: "Routine operations take valuable time away from clients, growth and strategic decisions. A dedicated administrative partner keeps documents, schedules and processes organized while your team stays focused.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Day-to-day Administration", description: "Document handling, scheduling, data entry and the recurring tasks that keep work moving." },
        { title: "Reporting & Records", description: "Accurate reports, organized files and clear records that stay easy to find and use." },
        { title: "Business Coordination", description: "Vendor, invoice and team coordination managed with consistent follow-up." },
      ],
      process: [
        { title: "Strategy Call", description: "We understand your workload, priorities and recurring administrative needs." },
        { title: "Discovery & Plan", description: "We map the tasks, tools and workflow that should be supported." },
        { title: "Dedicated Team", description: "We assign a reliable specialist and clear handover process." },
        { title: "Execute & Improve", description: "We complete the work, maintain accuracy and refine processes over time." },
      ],
    },
  },
  {
    slug: "customer-support",
    name: "Customer Support",
    category: "support",
    tagline: "Friendly, fast support your customers remember.",
    description: "Trained support specialists across email, chat and phone who protect your reputation and turn customers into advocates.",
    deliverables: ["Email & live chat support", "Phone & outbound support", "Helpdesk setup & management", "Knowledge base creation", "Satisfaction tracking"],
    image: IMG.support,
    pageContent: {
      whyItMatters: "Fast, thoughtful support protects customer trust and creates lasting relationships. A dedicated support team answers consistently, resolves issues and gives your business the time to grow.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Email & Chat Support", description: "Friendly, clear responses across the channels your customers use." },
        { title: "Phone & Outbound Support", description: "Professional assistance for inbound calls, follow-ups and account updates." },
        { title: "Helpdesk Management", description: "Ticket organization, escalation, reporting and knowledge-base support." },
      ],
      process: [
        { title: "Strategy Call", description: "We learn your customers, channels, tone and support requirements." },
        { title: "Discovery & Plan", description: "We define response standards, workflows and escalation rules." },
        { title: "Dedicated Team", description: "We train a consistent support team on your products and processes." },
        { title: "Execute & Improve", description: "We resolve enquiries and use feedback to improve service quality." },
      ],
    },
  },
  {
    slug: "business-operations-support",
    name: "Business Operations Support",
    category: "support",
    tagline: "Systems and people that let you scale with ease.",
    description: "Operational specialists who streamline workflows, manage projects and keep your team aligned as your business grows.",
    deliverables: ["Project management", "SOP & workflow design", "Tool stack optimization", "Team coordination", "Operational reporting"],
    image: IMG.operator,
    pageContent: {
      whyItMatters: "Growth creates complexity across projects, tools and responsibilities. Operations support brings structure to that complexity so work gets delivered on time and your team stays aligned.",
      deliverablesHeading: "What we deliver",
      deliverables: [
        { title: "Project Management", description: "Clear ownership, timelines, updates and follow-through across active work." },
        { title: "Process Optimization", description: "Documented SOPs and streamlined workflows that remove avoidable friction." },
        { title: "Operational Reporting", description: "Useful dashboards and reporting that show progress and bottlenecks." },
      ],
      process: [
        { title: "Strategy Call", description: "We understand your team structure, priorities and operating challenges." },
        { title: "Discovery & Plan", description: "We map workflows and define improvements with clear ownership." },
        { title: "Dedicated Team", description: "We place an operations specialist alongside your existing team." },
        { title: "Execute & Improve", description: "We manage delivery, reporting and continuous process improvement." },
      ],
    },
  },
];

export type Industry = {
  slug: string;
  name: string;
  tagline: string;
  heroTitle?: string;
  description: string;
  helpText?: string;
  challenges: string[];
  solutions?: { title: string; description: string }[];
  services: string[];
  image: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    heroTitle: "Digital marketing for the Real Estate industry",
    tagline: "ZERVV helps brokerages, agents and developers fill their pipeline with serious buyers, sellers and investors — not window shoppers.",
    description: "Property search now starts on a phone, not in an agency window. Buyers scroll listings on Instagram, watch walkthrough videos on TikTok and compare neighbourhoods on Google long before they call an agent. Interest-rate swings have made buyers more cautious and sales cycles longer, while portals and PropTech platforms compete for the same attention. The brokerages winning today are the ones with a recognisable digital presence, strong video content and a system for nurturing leads over months, not days.",
    helpText: "ZERVV turns your listings and local market knowledge into a steady flow of qualified enquiries, booked viewings and closed deals.",
    challenges: ["Inconsistent lead flow between seasons", "Slow follow-up losing hot prospects", "Standing out in crowded local markets"],
    solutions: [
      { title: "Local Search Visibility", description: "We use location-focused SEO and geo-targeted Meta and Google ads to put your listings in front of buyers and sellers in the exact areas and property types you serve." },
      { title: "Listings That Sell on Social", description: "We produce property walkthrough reels, agent-led videos and branded listing graphics that stop the scroll and turn followers into viewing requests." },
      { title: "Lead Nurturing & Tracking", description: "We build high-converting landing pages, connect them to your CRM and set up tracking, so you know which channel brings each lead and what every enquiry costs." },
    ],
    services: ["lead-generation", "paid-advertising", "marketing-automation", "content-creation"],
    image: IMG.realEstate,
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    heroTitle: "Digital marketing for the Healthcare industry",
    tagline: "ZERVV helps clinics, hospitals, dental practices and health brands earn patient trust online and keep appointment books full.",
    description: "Patients now research symptoms, compare doctors and read reviews before they ever book. Telehealth, online booking and private clinics have widened choice, so loyalty is no longer automatic. At the same time, healthcare marketing carries strict rules on privacy, claims and advertising that generic agencies often get wrong. Providers that grow are the ones who publish credible, helpful content, demonstrate their experience and make booking an appointment effortless.",
    helpText: "ZERVV builds a trusted digital presence that brings the right patients to your door while staying within healthcare advertising guidelines.",
    challenges: ["Building trust with new patients", "Managing high appointment volume", "Communicating clearly and responsibly"],
    solutions: [
      { title: "Patient Acquisition", description: "We combine local SEO, Google Business Profile optimisation and compliant paid campaigns to reach patients searching for your specialties in your area." },
      { title: "Trust-Building Content", description: "We create doctor explainer videos, educational social posts and patient-friendly graphics that answer common questions and position your team as the experts." },
      { title: "Frictionless Booking", description: "We design clear service pages and appointment funnels, then track every booking back to its source so you can see which campaigns fill your schedule." },
    ],
    services: ["lead-generation", "web-development", "customer-support", "administrative-support"],
    image: IMG.healthcare,
  },
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    heroTitle: "Digital marketing for the E-commerce industry",
    tagline: "ZERVV helps online stores and D2C brands drive profitable sales, higher order values and customers who come back.",
    description: "Online shopping is now led by social discovery: shoppers find products on TikTok, Instagram and YouTube, then buy in a few taps. Rising ad costs, privacy changes and marketplace competition have squeezed margins, so selling on discounts alone no longer works. Shoppers expect fast-loading stores, authentic reviews and creator-style content. Brands that scale combine scroll-stopping creative with tight conversion optimisation and strong retention.",
    helpText: "ZERVV turns your store into a revenue engine built on smart ads, compelling creative and data you can act on.",
    challenges: ["Rising customer acquisition costs", "Abandoned carts and low repeat rate", "Scaling content for every product"],
    solutions: [
      { title: "Performance Advertising", description: "We run and scale Meta, TikTok and Google Shopping campaigns with constant creative testing, focused on return on ad spend rather than vanity clicks." },
      { title: "Scroll-Stopping Creative", description: "We produce UGC-style videos, product reels, unboxing content and ad graphics built to sell on short-form platforms." },
      { title: "Store Conversion & Retention", description: "We improve product pages, checkout flow and email/SMS journeys to lift conversion rate and average order value, and track customer lifetime value by channel." },
    ],
    services: ["ai-marketing", "marketing-automation", "paid-advertising", "content-creation"],
    image: IMG.ecommerce,
  },
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    heroTitle: "Digital marketing for the SaaS & Technology industry",
    tagline: "ZERVV helps software companies and tech brands turn complex products into clear stories that drive sign-ups, demos and recurring revenue.",
    description: "Software markets are crowded, and AI tools are launching faster than buyers can evaluate them. Customer acquisition costs keep climbing while buyers expect free trials, product demos and peer reviews before they talk to sales. Growth now depends on product-led funnels, sharp positioning and content that educates. Tech companies that win communicate value in seconds and measure every step from first click to paid subscription.",
    helpText: "ZERVV helps SaaS and tech teams generate qualified pipeline and lower the cost of every new customer.",
    challenges: ["Long, complex buying journeys", "Low trial-to-paid conversion", "Explaining technical value simply"],
    solutions: [
      { title: "Demand Generation", description: "We run targeted LinkedIn, Google and Meta campaigns, backed by keyword-driven SEO content, to reach decision-makers actively searching for solutions like yours." },
    ],
    services: ["lead-generation", "landing-pages-sales-funnels", "ai-agents", "marketing-automation"],
    image: IMG.saas,
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    heroTitle: "Digital marketing for the Professional Services industry",
    tagline: "ZERVV helps law firms, accountants, architects and other specialist practices win higher-value clients through visible knowledge and trust.",
    description: "Referrals still matter, but clients now check a firm online before they ever pick up the phone. They read reviews, browse LinkedIn profiles and look for evidence of experience with their specific problem. Firms that rely only on word of mouth are losing ground to competitors who publish insights and show up on search. In a trust-driven market, a polished digital presence is now part of a firm's credibility.",
    helpText: "ZERVV positions your firm as the obvious expert choice and builds a reliable flow of qualified enquiries.",
    challenges: ["Relying on referrals alone", "Partners stuck in admin work", "Communicating specialist knowledge online"],
    solutions: [
      { title: "Search Visibility for Specialist Services", description: "We use SEO and targeted search ads to put your firm in front of clients looking for your specific services in your region." },
      { title: "Thought Leadership Content", description: "We turn your knowledge into LinkedIn posts, short expert videos, articles and branded graphics that build authority with decision-makers." },
      { title: "Consultation Funnels", description: "We design clear service pages and booking flows for consultations, and track which channels bring in your most valuable client enquiries." },
    ],
    services: ["lead-generation", "graphic-design-branding", "administrative-support", "business-operations-support"],
    image: IMG.professional,
  },
  {
    slug: "marketing-agencies",
    name: "Marketing Agencies",
    heroTitle: "White-label support for Marketing Agencies",
    tagline: "ZERVV works behind the scenes as your production and delivery partner, so you can take on more clients without hiring more staff.",
    description: "Agencies are under pressure from every side: clients want more content, faster turnaround and proof of ROI, while budgets stay flat. Short-form video now dominates every brief, yet in-house editing and design teams are expensive to scale. AI tools have raised client expectations without removing the need for skilled people. Growing agencies keep a lean core team and rely on trusted partners to deliver at volume.",
    helpText: "ZERVV becomes an extension of your team, delivering under your brand, to your standards and on your deadlines.",
    challenges: ["Capacity limits during growth spurts", "Hiring specialists is slow and costly", "Maintaining quality at scale"],
    solutions: [
      { title: "White-Label Content Production", description: "We edit short-form videos, reels and ads and design social and campaign graphics for your clients, delivered unbranded and ready to present." },
      { title: "Overflow Campaign Management", description: "We support your team with social media management, ad setup and campaign execution during busy periods or new client onboarding." },
      { title: "Scalable Delivery", description: "We work in your tools and workflows with clear turnaround times, so you can sell more retainers with confidence and protect your margins." },
    ],
    services: ["paid-advertising", "web-development", "graphic-design-branding", "content-creation"],
    image: IMG.agency,
  },
  {
    slug: "education",
    name: "Education",
    heroTitle: "Digital marketing for the Education industry",
    tagline: "ZERVV helps schools, universities, academies and e-learning platforms attract the right students and grow enrolments year after year.",
    description: "Students and parents now choose schools the way they choose any major purchase: by searching, comparing and watching. Online courses, international options and bootcamps have widened the field, and Gen Z judges an institution by its social feed as much as its prospectus. Enrolment cycles are seasonal and competitive, so institutions need to be visible at the exact moment families start researching. Those that grow show real student life, clear outcomes and an easy path from enquiry to application.",
    helpText: "ZERVV builds enrolment campaigns that reach students where they spend their time and guide them all the way to application.",
    challenges: ["Reaching students and parents online", "Converting interest into enrolments", "Keeping learners engaged"],
    solutions: [
      { title: "Enrolment Campaigns", description: "We plan seasonal paid campaigns on Meta, TikTok, YouTube and Google, timed around admission windows and targeted by age, location and programme interest." },
      { title: "Student-First Content", description: "We create campus tour reels, student testimonial videos, course explainers and social graphics that show what learning with you actually feels like." },
      { title: "Enquiry-to-Application Funnels", description: "We optimise course pages and enquiry forms, then track every lead from first click to submitted application so you know which programmes and channels perform." },
    ],
    services: ["content-creation", "paid-advertising", "ai-marketing", "landing-pages-sales-funnels"],
    image: IMG.education,
  },
  {
    slug: "startups-small-businesses",
    name: "Startups & Small Businesses",
    heroTitle: "Digital marketing for Startups & Small Businesses",
    tagline: "ZERVV gives founders and small business owners big-brand marketing on a budget that makes sense.",
    description: "Small businesses compete with established brands that have bigger budgets and full marketing teams. Founders wear many hats and rarely have time to post daily, edit videos or manage ads. Yet social platforms and local search give small brands a real chance to stand out with authentic content and smart targeting. The businesses that grow focus on a few channels that work, track every dollar spent, and stay consistent.",
    helpText: "ZERVV handles your marketing end to end, so you can focus on running and growing the business.",
    challenges: ["Limited time and budget", "Wearing too many hats", "Building a brand from scratch"],
    solutions: [
      { title: "Brand Foundations", description: "We create your logo, visual identity, social media templates and launch graphics so your business looks credible from day one." },
      { title: "Consistent Social Presence", description: "We plan, design and publish content and short-form videos across the platforms your customers use, building an audience month after month." },
      { title: "Budget-Smart Growth", description: "We run small, focused ad campaigns and local SEO, test what works, and scale only the channels that bring real customers." },
    ],
    services: ["graphic-design-branding", "web-development", "lead-generation", "business-operations-support"],
    image: IMG.startup,
  },
  {
    slug: "food-beverage",
    name: "Food & Beverage",
    heroTitle: "Digital marketing for the Food & Beverage industry",
    tagline: "ZERVV helps restaurants, cafés, cloud kitchens and food brands fill tables, boost orders and build a loyal following.",
    description: "People now decide where to eat by scrolling. Food videos on TikTok and Instagram drive cravings, and delivery apps put dozens of competitors one tap away. Diners check Google ratings and photos before they visit, and a single viral reel can fill a restaurant for weeks. Commission-heavy delivery platforms are also pushing brands to win more direct orders. Food businesses that thrive treat social content as their storefront.",
    helpText: "ZERVV makes your food look as good on screen as it tastes, and turns that attention into footfall and orders.",
    challenges: ["Standing out in crowded local feeds", "Turning social attention into orders", "Building direct customer loyalty"],
    solutions: [
      { title: "Crave-Worthy Content", description: "We produce food reels, behind-the-kitchen videos, menu graphics and promo creatives designed to go viral and make people hungry." },
      { title: "Local Discovery", description: "We optimise your Google Business Profile, manage reviews and run location-based ads to reach diners near you at mealtimes." },
      { title: "Direct Orders & Loyalty", description: "We promote direct ordering, offers and loyalty campaigns, and track which posts and ads drive bookings and orders." },
    ],
    services: ["content-creation", "paid-advertising", "lead-generation", "ai-marketing"],
    image: IMG.unboxing,
  },
  {
    slug: "hr-recruiting",
    name: "HR & Recruiting",
    heroTitle: "Digital marketing for the HR & Recruiting industry",
    tagline: "ZERVV helps recruitment agencies, staffing firms and HR tech companies attract top candidates and win more hiring clients.",
    description: "Recruiting is a two-sided market: firms must win employers and candidates at the same time. Talent has more choice than ever, remote work has widened competition, and job boards are crowded with near-identical listings. Candidates research employers on LinkedIn and social media before they apply, while hiring managers look for recruiters with a proven track record in their niche. Agencies that stand out build a recognisable brand and a steady pipeline on both sides.",
    helpText: "ZERVV builds your brand with employers and candidates alike, so the right people find you first.",
    challenges: ["Attracting candidates and hiring clients", "Standing out in crowded job listings", "Demonstrating recruiting experience"],
    solutions: [
      { title: "Client Acquisition", description: "We run LinkedIn and search campaigns and publish industry insights that position your firm as the go-to recruiter in your niche, bringing in new hiring mandates." },
      { title: "Candidate Attraction", description: "We create job ad creatives, employer-brand videos and social content that make your roles stand out and drive more qualified applications." },
      { title: "Pipeline Visibility", description: "We optimise job and service pages and track cost per applicant and per client lead, so you can invest where placements actually come from." },
    ],
    services: ["lead-generation", "content-creation", "landing-pages-sales-funnels", "ai-marketing"],
    image: IMG.support,
  },
  {
    slug: "consulting-firms",
    name: "Consulting Firms",
    heroTitle: "Digital marketing for Consulting Firms",
    tagline: "ZERVV helps management, strategy and specialist consultancies turn their knowledge into a predictable stream of high-value engagements.",
    description: "Consulting is a crowded, relationship-led market where buyers hire people they already trust. Decision-makers now vet consultants through LinkedIn, published insights and case studies long before a first meeting. Independent consultants and boutique firms compete directly with larger names by showing deeper knowledge of their niche. Long sales cycles mean firms need to stay visible to prospects for months, not just at the moment of need.",
    helpText: "ZERVV builds the authority and visibility that make senior buyers reach out to you first.",
    challenges: ["Standing out in a relationship-led market", "Building trust before the first meeting", "Nurturing prospects through long sales cycles"],
    solutions: [
      { title: "Authority Building", description: "We turn your frameworks and client wins into LinkedIn content, short video insights and case-study graphics that demonstrate results to decision-makers." },
      { title: "Targeted Outreach & Ads", description: "We run account-focused LinkedIn and search campaigns aimed at the industries, company sizes and job titles you want to work with." },
      { title: "Long-Cycle Nurturing", description: "We create landing pages, lead magnets and follow-up sequences that keep prospects engaged, and track which content moves them toward a discovery call." },
    ],
    services: ["account-based-marketing", "lead-generation", "content-creation", "landing-pages-sales-funnels"],
    image: consultingFirmsImage,
  },
  {
    slug: "logistics",
    name: "Logistics",
    heroTitle: "Digital marketing for the Logistics industry",
    tagline: "ZERVV helps freight forwarders, courier companies, 3PLs and transport firms win new contracts and stand out in a competitive market.",
    description: "The logistics industry has been reshaped by e-commerce growth, supply-chain disruptions and rising customer expectations for speed and real-time tracking. Shippers now compare providers online and expect transparency on pricing, coverage and reliability. Many logistics firms still rely on cold calls and personal networks, leaving their digital presence outdated. Those that invest in a modern brand and targeted B2B marketing win larger, longer contracts.",
    helpText: "ZERVV gives your logistics business a modern brand and a steady pipeline of shippers and B2B clients.",
    challenges: ["Finding new shippers and B2B clients", "Standing out among established providers", "Turning quote requests into contracts"],
    solutions: [
      { title: "B2B Lead Generation", description: "We run LinkedIn and Google campaigns and SEO targeted at the industries, routes and regions you serve, reaching procurement and supply-chain managers." },
      { title: "Credibility Content", description: "We produce fleet and warehouse videos, service explainers and branded graphics that show your capacity, reliability and coverage." },
      { title: "Quote Request Funnels", description: "We optimise service pages and quote request forms, and track each enquiry to its source so you can focus spend on the channels that win contracts." },
    ],
    services: ["lead-generation", "paid-advertising", "web-development", "landing-pages-sales-funnels"],
    image: IMG.tower,
  },
];

export const PROCESS = [
  { n: "01", title: "Strategy Call", text: "Book a free strategy call to discuss your goals, challenges and requirements." },
  { n: "02", title: "Discovery & Plan", text: "We study your business in depth and craft a personalized strategy and timeline." },
  { n: "03", title: "Dedicated Team", text: "We assign a dedicated expert or team — no recruiting, training or managing on your side." },
  { n: "04", title: "Execute & Scale", text: "We execute, track performance and keep you updated every step of the way." },
];

export const REASONS = [
  { title: "Fully managed", text: "No messy hiring process. We handle recruitment, training and management." },
  { title: "No long-term lock-in", text: "Start with a short-term project, evaluate the results, then scale." },
  { title: "Transparent by default", text: "Clear goals, regular updates and honest reporting on every project." },
  { title: "Results-driven", text: "Every plan is built around measurable outcomes for your business." },
  { title: "Cost-effective", text: "Flexible packages designed to fit different business sizes and budgets." },
  { title: "Built to scale", text: "Solutions that grow with you — from one service to a full team." },
];

export const PROMISES = [
  { quote: "You'll always know what's being done, what results are coming in, and how your campaigns are performing.", label: "Transparent reporting" },
  { quote: "No messy hiring process or long-term commitments — fully managed solutions that get you up and running fast.", label: "Fully managed" },
  { quote: "From day one, we focus on delivering measurable results and maintaining clear communication with you.", label: "Results first" },
  { quote: "Start with a short-term project to see how we work, then scale services as your business grows.", label: "Flexible engagement" },
];

export const PLATFORMS = ["Google Ads", "Meta", "LinkedIn", "TikTok", "Shopify", "WordPress", "Webflow", "HubSpot", "Klaviyo", "GoHighLevel", "Zapier", "Figma", "Mailchimp", "Salesforce"];

export type Project = {
  slug: string;
  title: string;
  industry: string;
  category: CategoryKey;
  services: string[];
  summary: string;
  image: string;
};

/* Project showcases describe scope only — client names and metrics are
   shared privately during consultations. Replace with approved case studies. */
export const PROJECTS: Project[] = [
  { slug: "social-media-marketing", title: "Social Media Marketing", industry: "Social Media", category: "creative", services: ["Content Creation", "Social Media Design"], summary: "A cohesive social content system built around clear brand voice and consistent publishing.", image: srRentalsSocialMedia },
  { slug: "go-high-level", title: "GoHighLevel", industry: "CRM & Automation", category: "automation", services: ["GoHighLevel Setup", "CRM Automation", "Sales Funnels"], summary: "A connected CRM and automation system for capturing, organizing, and following up with leads.", image: IMG.dataLaptop },
  { slug: "advertising-creatives", title: "Advertising Creatives", industry: "Advertising", category: "performance", services: ["Advertising Creatives", "Performance Marketing"], summary: "Campaign-ready creative assets designed to communicate offers clearly across paid channels.", image: "/paid-media/proplan-engineering-campaign.webp" },
  { slug: "saas-website-rebuild", title: "SaaS Website Rebuild", industry: "SaaS & Technology", category: "creative", services: ["Web Development", "Landing Pages"], summary: "A conversion-first website and trial funnel designed to explain complex value simply.", image: IMG.devs },
  { slug: "clinic-patient-journey", title: "Clinic Patient Journey", industry: "Healthcare", category: "support", services: ["Customer Support", "Admin Support"], summary: "Dedicated support specialists and booking workflows that keep the front desk calm.", image: IMG.clinic },
  { slug: "course-launch-campaign", title: "Course Launch Campaign", industry: "Education", category: "performance", services: ["Social Media", "Performance Marketing"], summary: "Launch content, paid social and email sequences to drive course enrolments.", image: IMG.kid },
];

export const FAQS = [
  { q: "What is ZERVV and what services do you offer?", a: "ZERVV is a results-driven digital marketing and business support agency dedicated to helping businesses grow and scale. We specialize in lead generation, web development, email and SMS marketing, graphic design, performance marketing, eCommerce marketing and business support." },
  { q: "How does the process work when I hire ZERVV?", a: "You start by booking a free strategy call to discuss your goals and requirements. Based on your needs, we assign a dedicated expert or team. You don't have to deal with recruitment, training or management — we take care of everything while keeping you updated every step of the way." },
  { q: "Can I try your services before committing long term?", a: "Yes. You can start with a short-term or trial project to see how we work and evaluate the results. Once you're satisfied, you can continue long-term or scale services as needed." },
  { q: "How do you maintain quality and accountability?", a: "Through transparent communication and regular progress updates. We set clear goals for each project and continuously track performance, so you always know what's being done and how it's performing." },
  { q: "What are your pricing options?", a: "Pricing is flexible and depends on the service and project scope. We offer packages designed to fit different business sizes and budgets, and provide a clear estimate during our consultation." },
  { q: "How do you onboard new clients?", a: "We begin with a discovery session to understand your business in depth, then create a personalized strategy, set timelines and start executing — focusing on measurable results and clear communication from day one." },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const industryBySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
export const categoryByKey = (key: CategoryKey) => CATEGORIES.find((c) => c.key === key)!;
const CATEGORY_PAGE_SLUGS: Record<Exclude<CategoryKey, "support">, string> = {
  performance: "paid-media",
  creative: "web-design-development",
  graphic: "graphic-designing",
  automation: "marketing-automation-services",
  seo: "seo-geo",
};
export const categoryPageSlug = (key: CategoryKey) =>
  key === "support" ? "business-support" : CATEGORY_PAGE_SLUGS[key];
export const categoryByPageSlug = (slug: string) =>
  CATEGORIES.find((category) => category.key !== "support" && categoryPageSlug(category.key) === slug);
export const servicesIn = (key: CategoryKey) => SERVICES.filter((s) => s.category === key && s.showInCategory !== false);
export const platformSlug = (platform: string) =>
  platform.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const platformPageSlug = (category: CategoryKey, platform: string) =>
  category === "automation" && platform === "GoHighLevel" ? "automation-go-high-level" : platformSlug(platform);
export const platformBySlug = (slug: string) => {
  const category = CATEGORIES.find((c) => c.platforms.some((platform) => platformPageSlug(c.key, platform) === slug));
  if (!category) return undefined;
  const name = category.platforms.find((platform) => platformPageSlug(category.key, platform) === slug);
  if (!name) return undefined;
  return { slug, name, category, services: servicesIn(category.key) };
};

/* Team — names, roles and photos as published on zervv.com */

export type TeamMember = { name: string; role: string; photo: string; bio: string; focus: string[] };

/* Bios are role-based placeholders (the live site uses lorem ipsum) — replace with approved bios. */
export const TEAM: TeamMember[] = [
  {
    name: "Awais Nadeem",
    role: "CEO",
    photo: PHOTO_AWAIS,
    bio: "Leads ZERVV's vision and strategy, making sure every client partnership is built around measurable growth and service that meets perfection.",
    focus: ["Strategy", "Leadership", "Client Partnerships"],
  },
  {
    name: "Arbaz Nadeem",
    role: "Operation & Sales Manager",
    photo: PHOTO_ARBAZ,
    bio: "Oversees day-to-day operations and sales, connecting new clients with the right team and keeping every project running smoothly.",
    focus: ["Operations", "Sales", "Project Delivery"],
  },
  {
    name: "Muhammad Usama",
    role: "Communication Sales Representative Head",
    photo: PHOTO_USAMA,
    bio: "Heads client communication and sales representation, ensuring every enquiry gets a fast, friendly and helpful response.",
    focus: ["Communication", "Client Relations", "Sales Support"],
  },
];

/* Project detail content — describes scope & approach only.
   No client names or performance figures (replace with approved case studies). */
export type ProjectDetail = {
  overview: string;
  challenge: string;
  goals: string[];
  approach: { title: string; text: string }[];
  deliverables: string[];
  serviceSlugs: string[];
  gallery: string[];
};

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  "go-high-level": {
    overview: "A practical GoHighLevel setup that brings lead capture, contact management, pipeline visibility, and follow-up automation into one connected workspace.",
    challenge: "Lead details and conversations were spread across disconnected tools, making it difficult to see the next action and keep follow-up consistent.",
    goals: ["Bring contacts and conversations into one CRM", "Make lead stages and ownership clear", "Create reliable follow-up workflows for new enquiries"],
    approach: [
      { title: "Workflow mapping", text: "Mapped enquiry sources, qualification needs, pipeline stages, and handoffs before configuring the account." },
      { title: "CRM setup", text: "Organized contacts, pipelines, calendars, and forms so the team can manage leads from one workspace." },
      { title: "Automation build", text: "Connected forms to appropriate email and SMS follow-ups, reminders, and task assignments." },
      { title: "Testing & handover", text: "Tested the end-to-end journey and documented the workflows for ongoing team use." },
    ],
    deliverables: ["GoHighLevel account configuration", "CRM pipeline and contact organization", "Lead capture forms and landing pages", "Email and SMS follow-up workflows", "Appointment and task reminders", "Workflow testing and handover notes"],
    serviceSlugs: ["marketing-automation", "landing-pages-sales-funnels", "lead-generation"],
    gallery: [IMG.dataLaptop, IMG.analytics],
  },
  "advertising-creatives": {
    overview: "A coordinated set of paid advertising creatives designed to make the offer easy to understand and give campaigns a consistent visual direction.",
    challenge: "Campaign assets need to work across placements and formats while staying recognizable, clear, and aligned with the brand.",
    goals: ["Build a consistent visual direction for campaign assets", "Adapt creative for key digital placements", "Make the offer and next step easy to understand"],
    approach: [
      { title: "Creative direction", text: "Reviewed the offer, audience, channel requirements, and existing brand assets to set a clear direction." },
      { title: "Concept development", text: "Developed visual concepts and messaging variations to communicate the campaign proposition." },
      { title: "Production", text: "Created adaptable static and motion-ready assets for selected advertising placements." },
      { title: "Review & delivery", text: "Checked each asset for legibility, consistency, and format requirements before handoff." },
    ],
    deliverables: ["Campaign creative direction", "Ad concepts and copy variations", "Static advertising assets", "Placement-ready creative adaptations", "Brand consistency review", "Final export files"],
    serviceSlugs: ["advertising-creatives", "paid-advertising", "content-creation"],
    gallery: ["/paid-media/proplan-engineering-campaign.webp", "/paid-media/lume-skin-glow-serum.webp"],
  },
  "saas-website-rebuild": {
    overview: "A conversion-first website rebuild and free-trial funnel for a software company — designed to explain a complex product simply and guide visitors to sign up.",
    challenge: "The old website was slow, hard to update and full of technical language, so visitors struggled to understand the product's value.",
    goals: ["Communicate the product's value in seconds", "Increase trial and demo sign-ups", "Give the team a site they can update themselves"],
    approach: [
      { title: "Messaging", text: "Simplified positioning and rewrote key pages around customer problems and outcomes." },
      { title: "UX & design", text: "Designed a clean, modern interface with clear paths to trial and demo." },
      { title: "Development", text: "Built a fast, responsive, CMS-driven website with technical SEO best practices." },
      { title: "Trial funnel", text: "Created dedicated landing pages and onboarding emails to support new sign-ups." },
    ],
    deliverables: ["Messaging & sitemap", "UX wireframes", "Custom website design", "CMS development", "Trial landing pages", "Analytics & event tracking"],
    serviceSlugs: ["web-development", "landing-pages-sales-funnels", "content-creation", "marketing-automation"],
    gallery: [IMG.saas, IMG.webDesign],
  },
  "clinic-patient-journey": {
    overview: "Dedicated support specialists and streamlined booking workflows for a healthcare clinic — keeping the front desk calm and every patient looked after.",
    challenge: "The front desk was overwhelmed by calls, emails and admin, leading to missed enquiries and long response times for patients.",
    goals: ["Answer every patient enquiry promptly", "Reduce admin load on clinic staff", "Create a smoother booking experience"],
    approach: [
      { title: "Process mapping", text: "Mapped the full patient journey from first enquiry to follow-up appointment." },
      { title: "Dedicated team", text: "Assigned trained support and admin specialists working as an extension of the clinic." },
      { title: "Booking workflows", text: "Set up clear booking, reminder and rescheduling workflows across phone, email and chat." },
      { title: "Quality & reporting", text: "Introduced response-time tracking and regular quality reviews with clinic management." },
    ],
    deliverables: ["Patient journey map", "Dedicated support specialists", "Admin & scheduling support", "Booking & reminder workflows", "Support scripts & SOPs", "Monthly service reports"],
    serviceSlugs: ["customer-support", "administrative-support", "business-operations-support", "marketing-automation"],
    gallery: [IMG.healthcare, IMG.support],
  },
  "social-media-marketing": {
    overview: "A social media content system that combines a clear visual direction, audience-relevant posts, and a consistent publishing rhythm across social channels.",
    challenge: "Irregular posting and disconnected creative made it harder to maintain a recognizable presence and keep content aligned with the brand.",
    goals: ["Create a consistent and recognizable social presence", "Plan useful content for the intended audience", "Make publishing and ongoing content production easier to manage"],
    approach: [
      { title: "Social strategy", text: "Reviewed the brand, audience, and channel priorities to establish content themes and a practical publishing plan." },
      { title: "Content planning", text: "Built a balanced calendar of educational, community, and promotional posts around the agreed themes." },
      { title: "Creative production", text: "Designed platform-appropriate posts and reusable formats with a consistent visual language." },
      { title: "Publishing & review", text: "Prepared content for publishing and used ongoing review to guide future topics and creative." },
    ],
    deliverables: ["Social channel and content review", "Content themes and publishing calendar", "Platform-ready social media designs", "Reusable content templates", "Caption and copy support", "Publishing and performance review"],
    serviceSlugs: ["content-creation", "social-media-design"],
    gallery: [srRentalsSocialMedia, greenhouseSocialGrid],
  },
  "course-launch-campaign": {
    overview: "A multi-channel launch campaign for an online course — combining launch content, paid social and email sequences to build interest and drive enrolments.",
    challenge: "The course had a strong curriculum but a small audience, and needed to generate awareness and enrolments within a fixed launch window.",
    goals: ["Build awareness ahead of launch", "Grow a waitlist of interested learners", "Convert the waitlist into enrolments"],
    approach: [
      { title: "Launch strategy", text: "Planned the pre-launch, launch and close phases with clear messaging for each." },
      { title: "Content", text: "Produced short-form videos, carousels and posts to educate and build anticipation." },
      { title: "Paid social", text: "Ran waitlist and enrolment campaigns with retargeting for engaged audiences." },
      { title: "Email sequences", text: "Built nurture, launch and cart-close email sequences for the waitlist." },
    ],
    deliverables: ["Launch plan & timeline", "Short-form video & social content", "Paid social campaigns", "Waitlist landing page", "Launch email sequences", "Post-launch review"],
    serviceSlugs: ["paid-advertising", "content-creation", "ai-marketing"],
    gallery: [IMG.education, IMG.creator],
  },
};

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);