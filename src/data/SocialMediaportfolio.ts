import devotionCollective from "@/assets/graphic-design/01-devotion-collective-wedding.webp";
import greenhouseSocialGrid from "@/assets/graphic-design/02-greenhouse-creative-social-grid.webp";
import juveaInstagram from "@/assets/graphic-design/03-juvea-aesthetics-instagram.webp";
import juveaSocialMedia from "@/assets/graphic-design/04-juvea-aesthetics-social.webp";
import luxeGatherInstagram from "@/assets/graphic-design/05-luxe-gather-instagram-spa.webp";
import luxeGatherSocial from "@/assets/graphic-design/06-luxe-gather-social-media.webp";
import srRentalsInstagram from "@/assets/graphic-design/07-sr-rentals-instagram.webp";
import srRentalsSocial from "@/assets/graphic-design/08-sr-rentals-social-media.webp";
import weddingInstagram from "@/assets/graphic-design/09-wedding-instagram-mockup.webp";
import greenhousePortfolio from "@/assets/graphic-design/10-greenhouse-creative-portfolio.webp";

export type SocialMediaCaseStudy = {
  slug: string;
  client: string;
  industry: string;
  summary: string;
  overview: string;
  deliverables: string[];
  image: string;
  hoverImage: string;
};

export const SOCIAL_MEDIA_CASES: SocialMediaCaseStudy[] = [
  {
    slug: "devotion-collective-weddings",
    client: "Devotion Collective Weddings",
    industry: "Weddings",
    summary: "Wedding-focused Instagram content with editorial imagery, story highlights, and a cohesive profile presentation.",
    overview: "The portfolio presents Devotion Collective Weddings through an Instagram profile, wedding photography, editorial posts, and story highlights for elopements, travel, and reviews.",
    deliverables: ["Instagram profile presentation", "Wedding and editorial post designs", "Story highlight covers", "Consistent visual direction"],
    image: devotionCollective,
    hoverImage: weddingInstagram,
  },
  {
    slug: "greenhouse-creative-collective",
    client: "Greenhouse Creative Collective",
    industry: "Arts & Community",
    summary: "A social content showcase for arts programming, community events, opportunities, and creative campaigns.",
    overview: "The Greenhouse Creative Collective showcase uses a coordinated social grid to present arts events, community initiatives, funding opportunities, and educational content.",
    deliverables: ["Social media grid design", "Event and program announcements", "Community-focused content", "Consistent graphic templates"],
    image: greenhousePortfolio,
    hoverImage: greenhouseSocialGrid,
  },
  {
    slug: "juvea-aesthetics",
    client: "Juvea Aesthetics",
    industry: "Aesthetics & Skin Health",
    summary: "A polished Instagram presence combining treatment information, educational posts, and clinic content.",
    overview: "The Juvea Aesthetics portfolio combines clinic and team photography with treatment-focused and educational posts, presented in a coordinated Instagram profile.",
    deliverables: ["Instagram profile presentation", "Treatment and service content", "Educational social posts", "Clinic and team content"],
    image: juveaSocialMedia,
    hoverImage: juveaInstagram,
  },
  {
    slug: "luxe-gather",
    client: "Luxe Gather",
    industry: "Kids Spa Parties",
    summary: "Bright social content showcasing spa party services, seasonal themes, and customer experiences.",
    overview: "The Luxe Gather showcase presents its mobile spa party experience with service posts, seasonal themed graphics, FAQs, and customer-focused content.",
    deliverables: ["Instagram profile presentation", "Service and promotion posts", "Seasonal social graphics", "Customer experience content"],
    image: luxeGatherSocial,
    hoverImage: luxeGatherInstagram,
  },
  {
    slug: "sr-rentals",
    client: "S&R Rentals",
    industry: "Car Rentals",
    summary: "A coordinated rental-focused social presence with vehicle promotions, booking information, and service highlights.",
    overview: "The S&R Rentals showcase organizes vehicle and rental promotions into an Instagram profile with booking information, service highlights, and clear calls to action.",
    deliverables: ["Instagram profile presentation", "Vehicle promotion posts", "Booking and rental information", "Branded social content"],
    image: srRentalsInstagram,
    hoverImage: srRentalsSocial,
  },
];

export const socialMediaCaseBySlug = (slug: string) =>
  SOCIAL_MEDIA_CASES.find((project) => project.slug === slug);