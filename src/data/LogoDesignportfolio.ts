import servicez from "@/assets/logo-design/01-servicez.webp";
import careGarden from "@/assets/logo-design/02-care-garden.webp";
import wowGlobalWellness from "@/assets/logo-design/03-wow-global-wellness.webp";
import resortDance from "@/assets/logo-design/04-resort-dance.webp";
import theVirtualz from "@/assets/logo-design/05-the-virtualz.webp";
import uDivine from "@/assets/logo-design/06-u-divine.webp";
import reminderStyle from "@/assets/logo-design/07-reminder-style.webp";
import basslineSessions from "@/assets/logo-design/08-bassline-sessions.webp";
import creatik from "@/assets/logo-design/09-creatik.webp";
import pettyWednesday from "@/assets/logo-design/10-petty-wednesday.webp";
import vervi from "@/assets/logo-design/11-vervi.webp";

export type LogoDesignProject = {
  client: string;
  industry: string;
  summary: string;
  image: string;
};

export const LOGO_DESIGN_PROJECTS: LogoDesignProject[] = [
  { client: "Servicez", industry: "Technology Brand", summary: "A modern, confident identity for a digital service brand.", image: servicez },
  { client: "Care Garden", industry: "Assisted Living", summary: "A warm, reassuring brand mark for an assisted living provider.", image: careGarden },
  { client: "W.O.W Global Wellness", industry: "Wellness Brand", summary: "A premium wellness identity built around balance and wellbeing.", image: wowGlobalWellness },
  { client: "Resort Dance", industry: "Entertainment Brand", summary: "An elegant script wordmark for a luxury dance and resort experience.", image: resortDance },
  { client: "The Virtualz", industry: "Virtual Assistance", summary: "A bold technology-focused identity for a virtual assistant agency.", image: theVirtualz },
  { client: "U-Divine Enterprises", industry: "Enterprise Brand", summary: "A distinctive mark and wordmark for a professional enterprise brand.", image: uDivine },
  { client: "Reminder Style", industry: "Lifestyle Brand", summary: "A sleek, motivational identity with a strong digital presence.", image: reminderStyle },
  { client: "Brassline Sessions", industry: "Music & Events", summary: "A refined emblem and wordmark for a premium music experience.", image: basslineSessions },
  { client: "Creatik", industry: "Creative Agency", summary: "A colorful, energetic identity for a creative and digital studio.", image: creatik },
  { client: "Petty Wednesday", industry: "Fashion & Lifestyle", summary: "A playful seasonal identity for a fashion and lifestyle brand.", image: pettyWednesday },
  { client: "Vervi", industry: "Video Editing Agency", summary: "A vibrant production identity for a professional video editing agency.", image: vervi },
];
