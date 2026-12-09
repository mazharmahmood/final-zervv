import uDivine from "@/assets/logo-design/12-u-divine.jpg";
import reminderStyleCopy from "@/assets/logo-design/13-reminder-style-copy.jpg";
import wowGlobalWellness from "@/assets/logo-design/15-wow-global-wellness.jpg";
import careGarden from "@/assets/logo-design/16-care-garden.jpg";
import servicez from "@/assets/logo-design/17-servicez.jpg";
import brasslineSessions from "@/assets/logo-design/18-brassline-sessions.jpg";
import vervi from "@/assets/logo-design/19-vervi.jpg";
import pettyWednesday from "@/assets/logo-design/20-petty-wednesday.jpg";
import resortDance from "@/assets/logo-design/21-resort-dance.jpg";
import theVirtualz from "@/assets/logo-design/23-the-virtualz.jpg";

export type LogoDesignProject = {
  client: string;
  industry: string;
  summary: string;
  image: string;
};

export const LOGO_DESIGN_PROJECTS: LogoDesignProject[] = [
  { client: "U-Divine Enterprises", industry: "Enterprise Brand", summary: "A distinctive mark and wordmark for a professional enterprise brand.", image: uDivine },
  { client: "Reminder Style", industry: "Lifestyle Brand", summary: "A refined, motivational identity with a strong digital presence.", image: reminderStyleCopy },
  { client: "W.O.W Global Wellness", industry: "Wellness Brand", summary: "A premium wellness identity built around balance and wellbeing.", image: wowGlobalWellness },
  { client: "Care Garden", industry: "Assisted Living", summary: "A warm, reassuring brand mark for an assisted living provider.", image: careGarden },
  { client: "Servicez", industry: "Technology Brand", summary: "A modern, confident identity for a digital service brand.", image: servicez },
  { client: "Brassline Sessions", industry: "Music & Events", summary: "A refined emblem and wordmark for a premium music experience.", image: brasslineSessions },
  { client: "Vervi", industry: "Video Editing Agency", summary: "A vibrant production identity for a professional video editing agency.", image: vervi },
  { client: "Petty Wednesday", industry: "Fashion & Lifestyle", summary: "A playful seasonal identity for a fashion and lifestyle brand.", image: pettyWednesday },
  { client: "Resort Dance", industry: "Entertainment Brand", summary: "An elegant script wordmark for a luxury dance and resort experience.", image: resortDance },
  { client: "The Virtualz", industry: "Virtual Assistance", summary: "A bold technology-focused identity for a virtual assistant agency.", image: theVirtualz },
];
