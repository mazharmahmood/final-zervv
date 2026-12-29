import luxeGatherInstagram from "@/assets/graphic-design/05-luxe-gather-instagram-spa.webp";
import srRentalsSocial from "@/assets/graphic-design/08-sr-rentals-social-media.webp";
import devotionWeddings from "@/assets/graphic-design/09-wedding-instagram-mockup.webp";
import greenhouseCreative from "@/assets/graphic-design/02-greenhouse-creative-social-grid.webp";
import juveaAesthetics from "@/assets/graphic-design/03-juvea-aesthetics-instagram.webp";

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
    industry: "Wedding Content",
    summary: "Wedding-focused Instagram content with editorial imagery, story highlights and a cohesive profile presentation.",
    overview: "The Devotion Collective Weddings showcase presents a romantic social media presence built around real wedding moments, editorial photography and cohesive story highlights.",
    deliverables: ["Instagram profile presentation", "Wedding feature posts", "Story highlight graphics", "Engagement-focused social content"],
    image: devotionWeddings,
    hoverImage: devotionWeddings,
  },
  {
    slug: "greenhouse-creative-collective",
    client: "Greenhouse Creative Collective",
    industry: "Arts & Community",
    summary: "A social content showcase for arts programming, community events, opportunities and creative campaigns.",
    overview: "The Greenhouse Creative Collective showcase combines community programming, arts opportunities and campaign graphics into a vibrant, consistent Instagram presence.",
    deliverables: ["Instagram profile presentation", "Community event posts", "Arts and funding campaigns", "Coordinated story graphics"],
    image: greenhouseCreative,
    hoverImage: greenhouseCreative,
  },
  {
    slug: "juvea-aesthetics",
    client: "Juvea Aesthetics",
    industry: "Medical Aesthetics",
    summary: "A polished Instagram presence combining treatment information, educational posts and clinic content.",
    overview: "The Juvea Aesthetics showcase presents treatment information and clinic updates in a polished, approachable social media system for a medical aesthetics practice.",
    deliverables: ["Instagram profile presentation", "Treatment and education posts", "Clinic team content", "Promotional social graphics"],
    image: juveaAesthetics,
    hoverImage: juveaAesthetics,
  },
  {
    slug: "luxe-gather",
    client: "Luxe Gather",
    industry: "Kids Spa Parties",
    summary: "Bright social content showcasing spa party services, seasonal themes and customer experiences.",
    overview: "The Luxe Gather showcase presents its mobile spa party experience with service posts, seasonal themed graphics, FAQs and customer-focused content.",
    deliverables: ["Instagram profile presentation", "Service and promotion posts", "Seasonal social graphics", "Customer experience content"],
    image: luxeGatherInstagram,
    hoverImage: luxeGatherInstagram,
  },
  {
    slug: "sr-rentals",
    client: "S&R Rentals",
    industry: "Car Rentals",
    summary: "A coordinated rental-focused social presence with vehicle promotions, booking information and service highlights.",
    overview: "The S&R Rentals showcase organizes vehicle and rental promotions into an Instagram profile with booking information, service highlights and clear calls to action.",
    deliverables: ["Instagram profile presentation", "Vehicle promotion posts", "Booking and rental information", "Branded social content"],
    image: srRentalsSocial,
    hoverImage: srRentalsSocial,
  },
];

export const socialMediaCaseBySlug = (slug: string) =>
  SOCIAL_MEDIA_CASES.find((project) => project.slug === slug);