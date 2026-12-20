// Central manifest of every project photo.
import logo from "@/assets/mmc/logo.jpg";
import hero from "@/assets/mmc/hero.jpg";
import aboutMain from "@/assets/mmc/about-main.jpg";
import aboutSignage from "@/assets/mmc/about-signage.jpg";
import extra1 from "@/assets/mmc/extra-1.jpg";
import extra2 from "@/assets/mmc/extra-2.jpg";
import extra3 from "@/assets/mmc/extra-3.jpg";

import cs1a from "@/assets/mmc/cs1-1.jpg";
import cs1b from "@/assets/mmc/cs1-2.jpg";
import cs1c from "@/assets/mmc/cs1-3.jpg";
import cs1d from "@/assets/mmc/cs1-4.jpg";
import cs1e from "@/assets/mmc/cs1-5.jpg";

import cs2a from "@/assets/mmc/cs2-1.jpg";
import cs2b from "@/assets/mmc/cs2-2.jpg";
import cs2c from "@/assets/mmc/cs2-3.jpg";
import cs2d from "@/assets/mmc/cs2-4.jpg";

import cs3a from "@/assets/mmc/cs3-1.jpg";
import cs3b from "@/assets/mmc/cs3-2.jpg";
import cs3c from "@/assets/mmc/cs3-3.jpg";
import cs3d from "@/assets/mmc/cs3-4.jpg";
import cs3e from "@/assets/mmc/cs3-5.jpg";
import cs3f from "@/assets/mmc/cs3-6.jpg";

import cs4a from "@/assets/mmc/cs4-1.jpg";
import cs4b from "@/assets/mmc/cs4-2.jpg";
import cs4c from "@/assets/mmc/cs4-3.jpg";
import cs4d from "@/assets/mmc/cs4-4.jpg";
import cs4e from "@/assets/mmc/cs4-5.jpg";
import cs4f from "@/assets/mmc/cs4-6.jpg";
import cs4g from "@/assets/mmc/cs4-7.jpg";
import cs4h from "@/assets/mmc/cs4-8.jpg";

import cs5a from "@/assets/mmc/cs5-1.jpg";
import cs5b from "@/assets/mmc/cs5-2.jpg";
import cs5c from "@/assets/mmc/cs5-3.jpg";
import cs5d from "@/assets/mmc/cs5-4.jpg";

import g1 from "@/assets/mmc/grid-1.jpg";
import g2 from "@/assets/mmc/grid-2.jpg";
import g3 from "@/assets/mmc/grid-3.jpg";
import g4 from "@/assets/mmc/grid-4.jpg";
import g5 from "@/assets/mmc/grid-5.jpg";
import g6 from "@/assets/mmc/grid-6.jpg";
import g7 from "@/assets/mmc/grid-7.jpg";
import g8 from "@/assets/mmc/grid-8.jpg";

const u = (a: string) => a;

export const IMG = {
  logo: u(logo),
  hero: u(hero),
  aboutMain: u(aboutMain),
  aboutSignage: u(aboutSignage),
};

export type CaseStudy = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  images: { src: string; alt: string }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs5",
    kicker: "Latest work",
    title: "Recent Site Delivery",
    description:
      "Most recent completion — from prepared platform through final surfacing and installation, handed over on programme.",
    images: [
      { src: u(cs5a), alt: "Recently completed MMC Projects site with finished surfacing" },
      { src: u(cs5b), alt: "Detail of installed infrastructure on a recent Durban project" },
      { src: u(cs5c), alt: "Handover-ready site delivered by MMC Projects" },
      { src: u(cs5d), alt: "Finished works on the latest MMC Projects contract" },
    ],
  },
  {
    id: "cs3",
    kicker: "Flagship infrastructure",
    title: "Bulk Infrastructure Programme",
    description:
      "Multi-phase infrastructure works: excavation, pipe installation, backfill and reinstatement across a large working footprint.",
    images: [
      { src: u(cs3a), alt: "Bulk excavation and pipe laying on a flagship infrastructure project" },
      { src: u(cs3b), alt: "Deep trench works with services being installed" },
      { src: u(cs3c), alt: "Site progress on major MMC Projects infrastructure job" },
      { src: u(cs3d), alt: "Heavy plant on a Durban infrastructure programme" },
      { src: u(cs3e), alt: "Backfill and compaction over installed services" },
      { src: u(cs3f), alt: "Wide site view of a flagship infrastructure programme" },
    ],
  },
  {
    id: "cs1",
    kicker: "Earthworks",
    title: "Site Development & Bulk Earthworks",
    description:
      "Cut-to-fill, platform preparation and bulk earthworks — establishing the working level for downstream construction.",
    images: [
      { src: u(cs1a), alt: "Bulk earthworks and platform cut on a Durban site" },
      { src: u(cs1b), alt: "Excavator shaping a working platform" },
      { src: u(cs1c), alt: "Prepared earthworks platform ready for civil works" },
      { src: u(cs1d), alt: "Site development progress by MMC Projects" },
      { src: u(cs1e), alt: "Graded platform for downstream construction" },
      { src: u(extra1), alt: "Site works crew on a KZN earthworks project" },
    ],
  },
  {
    id: "cs2",
    kicker: "Civil works",
    title: "Civil Works Progress",
    description:
      "Roadway forming, kerbing and stormwater — progressive civils delivered to spec on a live working site.",
    images: [
      { src: u(cs2a), alt: "Roadway forming and civil works in progress" },
      { src: u(cs2b), alt: "Stormwater installation on a civil works package" },
      { src: u(cs2c), alt: "Compaction and preparation for surfacing" },
      { src: u(cs2d), alt: "Civil works progress on a Durban project" },
      { src: u(extra2), alt: "Civils detail — installed infrastructure" },
    ],
  },
  {
    id: "cs4",
    kicker: "Detail works",
    title: "Site Works & Detailing",
    description:
      "Retaining, kerb detail, surfacing and finishing trades — the close-out work that makes a site ready for use.",
    images: [
      { src: u(cs4a), alt: "Retaining and surfacing detail on an MMC Projects site" },
      { src: u(cs4b), alt: "Kerb and edge detailing" },
      { src: u(cs4c), alt: "Close-out surfacing work" },
      { src: u(cs4d), alt: "Finishing trades on a completed platform" },
      { src: u(cs4e), alt: "Detail of installed hardworks" },
      { src: u(cs4f), alt: "Site detailing on a recent contract" },
      { src: u(cs4g), alt: "Completed civils detail" },
      { src: u(cs4h), alt: "Final site detailing and cleanup" },
    ],
  },
];

export const GALLERY: { src: string; alt: string }[] = [
  { src: u(g1), alt: "MMC Projects wide site view" },
  { src: u(g2), alt: "On-site progress photograph" },
  { src: u(g3), alt: "Site works in progress" },
  { src: u(g4), alt: "Civil works detail" },
  { src: u(g5), alt: "Infrastructure installation" },
  { src: u(g6), alt: "Bulk works progress" },
  { src: u(g7), alt: "Completed site detail" },
  { src: u(g8), alt: "Site progress photograph" },
  { src: u(extra3), alt: "Site works detail from a KZN project" },
];
