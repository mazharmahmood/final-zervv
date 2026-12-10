import bercoffPackaging from "@/assets/Projects/bercoff-tea-packaging-portfolio-showcase.png";
import bercoffTeaCollection from "@/assets/Projects/six-bercoff-teas-on-a-luxe-display.png";
import bestieBitesPackaging from "@/assets/Projects/bestie-bites-packaging-portfolio.png";
import bestieBitesJars from "@/assets/Projects/bestie-bites-premium-jar-showcase.png";
import moonLightPackaging from "@/assets/Projects/moon-light-cosmetic-packaging-showcase.png";
import moonLightDisplay from "@/assets/Projects/moon-light-luxury-cosmetics-display.png";
import natureNestIdentity from "@/assets/Projects/nature-nest-brand-identity.jpg";
import roseRadianceIdentity from "@/assets/Projects/rose-radiance-brand-identity.jpg";
import suaadFitBizIdentity from "@/assets/Projects/suaad-fitbiz-brand-identity.jpg";
import fitFoodieIdentity from "@/assets/Projects/fit-foodie-brand-identity.png";
import elenaWellnessPlaybook from "@/assets/graphic-design/11-elena-wellness-playbook.webp";
import loveAndHustleLaunchParty from "@/assets/graphic-design/12-love-and-hustle-launch-party.webp";
import clydebankVehicleHirePoster from "@/assets/graphic-design/13-clydebank-vehicle-hire-poster.webp";
import clydebankVanHirePriceGuide from "@/assets/graphic-design/14-clydebank-van-hire-price-guide.webp";
import smffcFlagFootballFlyer from "@/assets/graphic-design/15-smffc-flag-football-flyer.webp";
import start2FinishChildcareFlyer from "@/assets/graphic-design/16-start2finish-childcare-flyer.webp";

type GraphicDesignProject = {
  client: string;
  industry: string;
  summary: string;
  image: string;
  hoverImage: string;
};

type BrochureProject = {
  client: string;
  industry: string;
  summary: string;
  image: string;
};

export const BROCHURE_PROJECTS: BrochureProject[] = [
  {
    client: "Elena Wellness Playbook",
    industry: "Wellness & Fitness",
    summary: "A premium wellness playbook with ocean-inspired imagery and a refined editorial cover.",
    image: elenaWellnessPlaybook,
  },
  {
    client: "Love & Hustle Launch Party",
    industry: "Event Promotion",
    summary: "A vibrant launch-party poster designed to spotlight the featured performance and event details.",
    image: loveAndHustleLaunchParty,
  },
  {
    client: "Clydebank Vehicle Hire",
    industry: "Vehicle Hire Poster",
    summary: "A promotional poster highlighting vehicle options, booking details and contact information.",
    image: clydebankVehicleHirePoster,
  },
  {
    client: "Clydebank Van Hire Price Guide",
    industry: "Price Guide",
    summary: "A clear van hire price guide presenting daily and weekly rates at a glance.",
    image: clydebankVanHirePriceGuide,
  },
  {
    client: "SMFFC Flag Football",
    industry: "Sports Event Flyer",
    summary: "A high-energy flyer covering a flag football clinic, tournament and sign-up details.",
    image: smffcFlagFootballFlyer,
  },
  {
    client: "Start2Finish Childcare",
    industry: "Childcare Marketing",
    summary: "A polished childcare business flyer with a clear message and call to action.",
    image: start2FinishChildcareFlyer,
  },
];

export const GRAPHIC_DESIGN_PROJECTS: GraphicDesignProject[] = [
  {
    client: "BERCOFF",
    industry: "Tea Packaging",
    summary: "A colorful packaging and label system for a six-variety herbal tea collection.",
    image: bercoffPackaging,
    hoverImage: bercoffTeaCollection,
  },
  {
    client: "Bestie Bites",
    industry: "Pet Wellness Packaging",
    summary: "Playful, shelf-ready packaging for a collection of functional dog chews.",
    image: bestieBitesPackaging,
    hoverImage: bestieBitesJars,
  },
  {
    client: "Moon Light",
    industry: "Cosmetics Packaging",
    summary: "A refined cosmetics packaging system pairing soft florals with a luxe purple palette.",
    image: moonLightPackaging,
    hoverImage: moonLightDisplay,
  },
  {
    client: "Nature Nest",
    industry: "Brand Identity",
    summary: "A natural, earthy visual identity for a pure and nourishing food brand.",
    image: natureNestIdentity,
    hoverImage: natureNestIdentity,
  },
  {
    client: "Rose & Radiance Wellness",
    industry: "Wellness Brand Identity",
    summary: "A soft, floral identity for a wellness brand focused on calm and self-care.",
    image: roseRadianceIdentity,
    hoverImage: roseRadianceIdentity,
  },
  {
    client: "SuaadFitBiz",
    industry: "Wellness Brand Identity",
    summary: "A refined identity for a luxury wellness and fitness consulting brand.",
    image: suaadFitBizIdentity,
    hoverImage: suaadFitBizIdentity,
  },
  {
    client: "Fit Foodie",
    industry: "Brand Identity",
    summary: "A bold food brand identity with a distinctive logo and coordinated brand assets.",
    image: fitFoodieIdentity,
    hoverImage: fitFoodieIdentity,
  },
];