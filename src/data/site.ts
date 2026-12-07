import { PHOTO_ARBAZ, PHOTO_AWAIS, PHOTO_USAMA } from "@/assets/team/photos";
import { FITFOODIE_BOARD, FITFOODIE_PACK } from "@/assets/Projects/images";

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
  realEstate: px(30580640),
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
  phone: "+1 (859) 254-6589",
  phoneHref: "tel:+18592546589",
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
    name: "Web Designs & Development",
    short: "Web",
    description: "Brands, websites and content crafted to look premium and convert visitors into customers.",
    platforms: ["Custom Code", "Go High Level", "Webflow / Lovable"],
    howTo: [
      { name: "UI/UX Design", slug: "ui-ux-design" },
      { name: "Forms", slug: "forms" },
      { name: "Landing Pages & Sales Funnel", slug: "landing-pages-sales-funnels" },
      { name: "E-commerce Store", slug: "ecommerce-store" },
    ],
    image: IMG.webDesign,
  },
  {
    key: "graphic",
    name: "Graphic Designing",
    short: "Graphic Design",
    description: "Distinctive brand and campaign visuals that make every message look consistent and premium.",
    platforms: ["Canva", "Adobe Photoshop", "Illustratur", "Infinity", "Figma"],
    howTo: [
      { name: "Branding", slug: "graphic-design-branding" },
      { name: "Social Media Design", slug: "social-media-design" },
      { name: "Packaging Concepts", slug: "packaging-concepts" },
      { name: "Brochures", slug: "brochures" },
      { name: "Advertising Creatives", slug: "advertising-creatives" },
      { name: "Logo Design", slug: "logo-design" },
    ],
    image: IMG.branding,
  },
  {
    key: "automation",
    name: "Marketing Automation",
    short: "Automation",
    description: "Connected systems that nurture leads, recover revenue and scale without extra headcount.",
    platforms: ["Zapier", "Go High Level", "HubSpot", "Klaviyo / Instantly", "HubSpot"],
    howTo: [
      { name: "Email & SMS Marketing", slug: "email-sms-marketing" },
      { name: "CRM Integration", slug: "crm-integration" },
      { name: "E-commerce Marketing", slug: "ecommerce-marketing" },
      { name: "Business Process Marketing", slug: "business-process-marketing" },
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
      { name: "Tracking & Analytics", slug: "tracking-analytics" },
    ],
    image: IMG.analytics,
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
  expertise?: boolean;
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
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "performance",
    expertise: false,
    tagline: "Integrated strategies that turn attention into revenue.",
    description: "We build a connected marketing system across search, social and content — aligned to your goals and measured against real business outcomes.",
    deliverables: ["Growth strategy & channel planning", "SEO & content marketing", "Multi-channel campaign management", "Conversion tracking & analytics", "Monthly performance reporting"],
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
  {
    slug: "social-media-management",
    name: "Social Media Management",
    category: "performance",
    expertise: false,
    tagline: "A consistent, on-brand presence that builds community.",
    description: "Strategy, content and community management that keep your brand visible, relevant and engaging on the platforms your audience uses most.",
    deliverables: ["Content strategy & calendar", "Post design & copywriting", "Community management", "Platform growth tactics", "Monthly insights report"],
    image: IMG.social,
  },
  // CREATIVE & DEVELOPMENT
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    category: "creative",
    tagline: "Clear, intuitive experiences built around user needs.",
    description: "User-centered interfaces and journeys that make every interaction simple, accessible and aligned with conversion goals.",
    deliverables: ["UX discovery & research", "Wireframes & prototypes", "Interface design systems", "Usability testing", "Developer-ready specifications"],
    image: IMG.webDesign,
  },
  {
    slug: "forms",
    name: "Forms",
    category: "creative",
    tagline: "High-converting forms that capture the right information.",
    description: "Streamlined lead, application and checkout forms designed for completion, qualification and reliable data capture.",
    deliverables: ["Form strategy & field planning", "Responsive form design", "Conditional logic", "CRM and tool integrations", "Submission analytics"],
    image: IMG.laptopSite,
  },
  {
    slug: "ecommerce-store",
    name: "E-commerce Store",
    category: "creative",
    tagline: "Fast, memorable stores designed to sell.",
    description: "Custom e-commerce experiences that connect a premium storefront with a smooth, scalable buying journey.",
    deliverables: ["Store UX and design", "Product catalog setup", "Payment and shipping setup", "Conversion optimization", "Analytics and tracking"],
    image: IMG.ecommerce,
  },
  {
    slug: "web-development",
    name: "Web Development",
    category: "creative",
    expertise: false,
    tagline: "Fast, scalable websites engineered to convert.",
    description: "Custom, responsive websites built for speed, SEO and conversion — easy for your team to manage and ready to grow with your business.",
    deliverables: ["UX strategy & wireframes", "Custom design & development", "CMS setup (WordPress, Shopify, Webflow)", "Speed & technical SEO", "Analytics & tracking setup"],
    image: IMG.webDesign,
  },
  {
    slug: "landing-pages-sales-funnels",
    name: "Landing Pages & Sales Funnels",
    category: "creative",
    tagline: "Focused journeys that move visitors to action.",
    description: "Conversion-first landing pages and multi-step funnels designed around a single goal — capture, nurture and close.",
    deliverables: ["Funnel strategy & mapping", "High-converting page design", "Copywriting & offer framing", "A/B testing", "Checkout & form optimization"],
    image: IMG.laptopSite,
  },
  {
    slug: "graphic-design-branding",
    name: "Branding",
    category: "graphic",
    tagline: "Scroll-stopping visuals, from brand kits to social content.",
    description: "Distinctive identities and design systems that make your brand instantly recognizable and consistently premium across every touchpoint.",
    deliverables: ["Logo & visual identity", "Brand guidelines & kits", "Social media creatives", "Ad & campaign design", "Print & product design"],
    image: IMG.branding,
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    category: "graphic",
    expertise: false,
    tagline: "Stories, copy and visuals that make campaigns perform.",
    description: "Content that educates, entertains and converts — produced to fit your voice, your audience and every channel you publish on.",
    deliverables: ["Content strategy", "Website & blog copy", "Short-form video & reels", "Email & ad copywriting", "Content repurposing"],
    image: IMG.creator,
  },
  {
    slug: "social-media-design",
    name: "Social Media Design",
    category: "graphic",
    tagline: "On-brand creative built for every feed.",
    description: "Consistent, platform-ready visual content that captures attention and strengthens your brand across social channels.",
    deliverables: ["Social content templates", "Post and story design", "Campaign creative", "Format and size optimization", "Brand consistency"],
    image: IMG.social,
  },
  {
    slug: "packaging-concepts",
    name: "Packaging Concepts",
    category: "graphic",
    tagline: "Packaging that makes products stand out.",
    description: "Strategic packaging concepts that communicate product value clearly and remain distinctive at shelf and screen.",
    deliverables: ["Packaging strategy", "Concept exploration", "Label and dieline design", "Mockups and previews", "Print-ready artwork"],
    image: IMG.branding,
  },
  {
    slug: "brochures",
    name: "Brochures",
    category: "graphic",
    tagline: "Professional print and digital brochures.",
    description: "Structured, persuasive brochures that present your offer clearly across sales meetings, events and digital downloads.",
    deliverables: ["Content structure", "Editorial and visual layout", "Print and digital formats", "Brand application", "Production-ready files"],
    image: IMG.branding,
  },
  {
    slug: "advertising-creatives",
    name: "Advertising Creatives",
    category: "graphic",
    tagline: "Scroll-stopping assets engineered for campaigns.",
    description: "Channel-specific advertising creative designed to communicate quickly, test clearly and support paid campaign goals.",
    deliverables: ["Creative concepts", "Static and display assets", "Ad copy alignment", "Campaign variations", "Format exports"],
    image: IMG.dataLaptop,
  },
  {
    slug: "logo-design",
    name: "Logo Design",
    category: "graphic",
    tagline: "A memorable mark built for every application.",
    description: "Distinctive logo systems that express your positioning and stay recognizable across digital, print and product use.",
    deliverables: ["Discovery and positioning", "Concept development", "Logo refinement", "Primary and secondary marks", "Brand usage guidelines"],
    image: IMG.branding,
  },
  // MARKETING AUTOMATION
  {
    slug: "email-sms-marketing",
    name: "Email & SMS Marketing",
    category: "automation",
    tagline: "Owned-channel campaigns that drive repeat revenue.",
    description: "Segmented campaigns and automated flows that speak to the right customer at the right moment — straight to their inbox or phone.",
    deliverables: ["List growth & segmentation", "Welcome, cart & win-back flows", "Campaign design & copy", "SMS strategy & compliance", "Deliverability optimization"],
    image: IMG.founder,
  },
  {
    slug: "crm-integration",
    name: "CRM Integration",
    category: "automation",
    tagline: "Connected data, cleaner pipelines, smarter follow-ups.",
    description: "We set up and connect your CRM to your website, ads and tools so every lead is captured, tracked and followed up automatically.",
    deliverables: ["CRM selection & setup", "Pipeline & stage design", "Tool & form integrations", "Data migration & cleanup", "Team training & documentation"],
    image: IMG.devs,
  },
  {
    slug: "marketing-automation",
    name: "Marketing Automation",
    category: "automation",
    tagline: "Workflows that nurture leads around the clock.",
    description: "Smart, trigger-based workflows that qualify, nurture and route leads — so your team spends time on conversations, not admin.",
    deliverables: ["Automation strategy & mapping", "Lead nurturing sequences", "Lead scoring & routing", "Zapier / Make workflows", "Reporting dashboards"],
    image: IMG.saas,
  },
  {
    slug: "ecommerce-marketing",
    name: "E-commerce Marketing",
    category: "automation",
    tagline: "Full-funnel growth for online stores.",
    description: "Full-funnel solutions for DTC brands — from product ads to checkout optimization and retention that drives lifetime value.",
    deliverables: ["Product feed & shopping ads", "Store conversion optimization", "Retention & loyalty flows", "Marketplace support", "Revenue analytics"],
    image: IMG.ecommerce,
  },
  {
    slug: "business-process-marketing",
    name: "Business Process Marketing",
    category: "automation",
    tagline: "Marketing processes that run with less manual work.",
    description: "Structured lead, campaign and follow-up processes that connect people, tools and clear ownership across the funnel.",
    deliverables: ["Process mapping", "Campaign workflow design", "Lead routing", "Team handoff automation", "Performance reporting"],
    image: IMG.saas,
  },
  // SEO & GEO
  {
    slug: "organic-content-strategies",
    name: "Organic Content Strategies",
    category: "seo",
    tagline: "Content plans designed to earn visibility.",
    description: "Search-informed content strategies that build topical authority and help customers find useful answers throughout the buying journey.",
    deliverables: ["Keyword and topic research", "Search and GEO strategy", "Content cluster planning", "Editorial calendar", "Content optimization"],
    image: IMG.analytics,
  },
  {
    slug: "tracking-analytics",
    name: "Tracking & Analytics",
    category: "seo",
    tagline: "Reliable measurement behind every marketing decision.",
    description: "Transparent measurement foundations that connect content and campaign activity to qualified actions and business outcomes.",
    deliverables: ["Analytics implementation", "Conversion event setup", "Dashboard configuration", "Attribution planning", "Regular reporting"],
    image: IMG.dataLaptop,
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
  },
  {
    slug: "customer-support",
    name: "Customer Support",
    category: "support",
    tagline: "Friendly, fast support your customers remember.",
    description: "Trained support specialists across email, chat and phone who protect your reputation and turn customers into advocates.",
    deliverables: ["Email & live chat support", "Phone & outbound support", "Helpdesk setup & management", "Knowledge base creation", "Satisfaction tracking"],
    image: IMG.support,
  },
  {
    slug: "business-operations-support",
    name: "Business Operations Support",
    category: "support",
    tagline: "Systems and people that let you scale with ease.",
    description: "Operational specialists who streamline workflows, manage projects and keep your team aligned as your business grows.",
    deliverables: ["Project management", "SOP & workflow design", "Tool stack optimization", "Team coordination", "Operational reporting"],
    image: IMG.operator,
  },
];

export type Industry = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  challenges: string[];
  services: string[];
  image: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "More listings. More qualified buyers.",
    description: "Lead engines, listing campaigns and follow-up automation for agents, brokerages and developers who want a steady flow of serious buyers and sellers.",
    challenges: ["Inconsistent lead flow between seasons", "Slow follow-up losing hot prospects", "Standing out in crowded local markets"],
    services: ["lead-generation", "paid-advertising", "crm-integration", "social-media-management"],
    image: IMG.realEstate,
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    tagline: "Trusted visibility. More booked appointments.",
    description: "Compliant, patient-first marketing and support for clinics, practices and health brands that need to build trust and fill their calendars.",
    challenges: ["Building trust with new patients", "Managing high appointment volume", "Communicating clearly and responsibly"],
    services: ["digital-marketing", "web-development", "customer-support", "administrative-support"],
    image: IMG.healthcare,
  },
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    tagline: "From product ads to checkout and beyond.",
    description: "Full-funnel growth for DTC and retail brands — acquisition, conversion and retention working as one revenue system.",
    challenges: ["Rising customer acquisition costs", "Abandoned carts and low repeat rate", "Scaling content for every product"],
    services: ["ecommerce-marketing", "email-sms-marketing", "paid-advertising", "content-creation"],
    image: IMG.ecommerce,
  },
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    tagline: "Pipeline, trials and product-led growth.",
    description: "Demand generation, conversion-focused websites and lifecycle automation for software and technology companies.",
    challenges: ["Long, complex buying journeys", "Low trial-to-paid conversion", "Explaining technical value simply"],
    services: ["lead-generation", "landing-pages-sales-funnels", "marketing-automation", "crm-integration"],
    image: IMG.saas,
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    tagline: "Authority that turns into appointments.",
    description: "Positioning, lead generation and operational support for consultancies, legal, finance and advisory firms.",
    challenges: ["Relying on referrals alone", "Partners stuck in admin work", "Communicating expertise online"],
    services: ["digital-marketing", "graphic-design-branding", "administrative-support", "business-operations-support"],
    image: IMG.professional,
  },
  {
    slug: "marketing-agencies",
    name: "Marketing Agencies",
    tagline: "Your white-label growth partner.",
    description: "Reliable fulfilment and specialist talent that help agencies deliver more for clients — without adding overhead.",
    challenges: ["Capacity limits during growth spurts", "Hiring specialists is slow and costly", "Maintaining quality at scale"],
    services: ["paid-advertising", "web-development", "graphic-design-branding", "social-media-management"],
    image: IMG.agency,
  },
  {
    slug: "education",
    name: "Education",
    tagline: "Enrolments, engagement and community.",
    description: "Campaigns, content and automation for schools, course creators and edtech platforms looking to grow enrolments.",
    challenges: ["Reaching students and parents online", "Converting interest into enrolments", "Keeping learners engaged"],
    services: ["social-media-management", "content-creation", "email-sms-marketing", "landing-pages-sales-funnels"],
    image: IMG.education,
  },
  {
    slug: "startups-small-businesses",
    name: "Startups & Small Businesses",
    tagline: "Big-agency thinking, startup-friendly flexibility.",
    description: "Cost-effective, flexible solutions that give founders a complete growth and support team from day one.",
    challenges: ["Limited time and budget", "Wearing too many hats", "Building a brand from scratch"],
    services: ["graphic-design-branding", "web-development", "digital-marketing", "business-operations-support"],
    image: IMG.startup,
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
  { slug: "brand-identity-refresh", title: "Brand Identity Refresh", industry: "Professional Services", category: "creative", services: ["Branding", "Content Creation"], summary: "A modern identity system, brand kit and social templates for a growing firm.", image: IMG.branding },
  { slug: "property-lead-engine", title: "Property Lead Engine", industry: "Real Estate", category: "performance", services: ["Lead Generation", "Performance Marketing", "CRM Integration"], summary: "A full-funnel lead system connecting listing ads, landing pages and instant CRM follow-up.", image: IMG.villa },
  { slug: "dtc-store-growth", title: "DTC Store Growth System", industry: "E-commerce & Retail", category: "automation", services: ["E-commerce Marketing", "Email & SMS"], summary: "Shopping ads, cart recovery and retention flows built as one revenue engine.", image: IMG.unboxing },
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
  CATEGORIES.find((category) => categoryPageSlug(category.key) === slug);
export const servicesIn = (key: CategoryKey) => SERVICES.filter((s) => s.category === key && s.expertise !== false);
export const platformSlug = (platform: string) =>
  platform.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const platformBySlug = (slug: string) => {
  const category = CATEGORIES.find((c) => c.platforms.some((platform) => platformSlug(platform) === slug));
  if (!category) return undefined;
  const name = category.platforms.find((platform) => platformSlug(platform) === slug)!;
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
  "property-lead-engine": {
    overview: "A complete lead generation system for a real estate business — connecting listing ads, high-intent landing pages and instant CRM follow-up into one predictable pipeline.",
    challenge: "Leads arrived from scattered sources, follow-up was manual and slow, and hot prospects were going cold before an agent could respond.",
    goals: ["Create a steady, predictable flow of buyer and seller leads", "Respond to every new enquiry within minutes", "Give agents one clear view of the pipeline"],
    approach: [
      { title: "Audience & offer", text: "Defined buyer and seller profiles and built lead magnets around valuations and new listings." },
      { title: "Campaign build", text: "Launched listing and retargeting campaigns across Meta and Google with location-based targeting." },
      { title: "Landing pages", text: "Designed focused, mobile-first landing pages for each campaign with short qualification forms." },
      { title: "CRM automation", text: "Connected forms to the CRM with instant SMS and email follow-up and agent assignment rules." },
    ],
    deliverables: ["Lead magnet & offer strategy", "Meta & Google ad campaigns", "Campaign landing pages", "CRM pipeline setup", "Automated SMS & email follow-up", "Weekly reporting dashboard"],
    serviceSlugs: ["lead-generation", "paid-advertising", "crm-integration", "landing-pages-sales-funnels"],
    gallery: [IMG.realEstate, IMG.professional],
  },
  "dtc-store-growth": {
    overview: "A full-funnel growth system for a direct-to-consumer online store — shopping ads, cart recovery and retention flows working together as one revenue engine.",
    challenge: "Acquisition costs were rising, many shoppers abandoned their carts, and first-time buyers rarely came back for a second purchase.",
    goals: ["Improve the efficiency of paid acquisition", "Recover more abandoned checkouts", "Turn first-time buyers into repeat customers"],
    approach: [
      { title: "Store audit", text: "Reviewed the product feed, store experience and checkout to find friction and quick wins." },
      { title: "Shopping ads", text: "Rebuilt the product feed and launched structured shopping and retargeting campaigns." },
      { title: "Recovery flows", text: "Created browse, cart and checkout abandonment flows across email and SMS." },
      { title: "Retention", text: "Added post-purchase, replenishment and win-back sequences to encourage repeat orders." },
    ],
    deliverables: ["Store & checkout audit", "Product feed optimization", "Shopping & retargeting ads", "Email & SMS recovery flows", "Post-purchase & win-back sequences", "Revenue reporting"],
    serviceSlugs: ["ecommerce-marketing", "email-sms-marketing", "paid-advertising", "marketing-automation"],
    gallery: [IMG.ecommerce, IMG.founder],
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
    serviceSlugs: ["customer-support", "administrative-support", "business-operations-support", "crm-integration"],
    gallery: [IMG.healthcare, IMG.support],
  },
  "brand-identity-refresh": {
    overview: "A modern identity system, brand kit and social media templates for a growing professional services firm ready to look as good as the work it delivers.",
    challenge: "The firm's visual identity felt dated and inconsistent across its website, proposals and social channels.",
    goals: ["Create a modern, confident brand identity", "Ensure consistency across every touchpoint", "Make on-brand content easy for the team to produce"],
    approach: [
      { title: "Discovery", text: "Explored the firm's values, audience and competitors to define a clear brand direction." },
      { title: "Identity design", text: "Developed the logo refinement, colour palette, typography and visual language." },
      { title: "Brand kit", text: "Produced brand guidelines plus templates for proposals, presentations and documents." },
      { title: "Content system", text: "Designed reusable social media templates and an initial set of launch content." },
    ],
    deliverables: ["Brand discovery workshop", "Visual identity system", "Brand guidelines", "Document & presentation templates", "Social media templates", "Launch content"],
    serviceSlugs: ["graphic-design-branding", "content-creation", "social-media-management", "web-development"],
    gallery: [IMG.professional, IMG.agency],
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
    serviceSlugs: ["social-media-management", "paid-advertising", "content-creation", "email-sms-marketing"],
    gallery: [IMG.education, IMG.creator],
  },
};

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);