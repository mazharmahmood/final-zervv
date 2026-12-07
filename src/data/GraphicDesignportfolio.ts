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

type GraphicDesignProject = {
  client: string;
  industry: string;
  summary: string;
  image: string;
  hoverImage: string;
};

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