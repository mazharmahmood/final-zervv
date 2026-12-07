import mommShq from "@/assets/Projects/momm-sh-hq-ui-ux.webp";
import natureNest from "@/assets/Projects/nature-nest-ui-ux.webp";
import theVirtualz from "@/assets/Projects/the-virtualz-ui-ux.webp";
import ubuildIqs from "@/assets/Projects/ubuild-iqs-ui-ux.webp";
import uDivine from "@/assets/Projects/u-divine-ui-ux.webp";
import academix from "@/assets/Projects/academix-ui-ux.webp";
import wowGlobalWellness from "@/assets/Projects/wow-global-wellness-ui-ux.webp";

type UiUxProject = {
  client: string;
  summary: string;
  image: string;
};

export const UI_UX_PROJECTS: UiUxProject[] = [
  {
    client: "MOMM.SH.HQ",
    summary: "A responsive digital home for an AI learning and peer community.",
    image: mommShq,
  },
  {
    client: "Nature Nest",
    summary: "A responsive organic shop experience for browsing and buying products.",
    image: natureNest,
  },
  {
    client: "The Virtualz",
    summary: "A desktop and mobile experience for discovering virtual assistant services.",
    image: theVirtualz,
  },
  {
    client: "UBuild IQS",
    summary: "A construction estimating interface designed to make project planning clear.",
    image: ubuildIqs,
  },
  {
    client: "U-Divine",
    summary: "A responsive service website for transportation and facility solutions.",
    image: uDivine,
  },
  {
    client: "Academix",
    summary: "A responsive learning platform designed to support students and families.",
    image: academix,
  },
  {
    client: "W.O.W Global Wellness",
    summary: "A refined wellness experience for hospitality and global wellness brands.",
    image: wowGlobalWellness,
  },
];
