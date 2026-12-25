import type { ImageMetadata } from "astro";
import fcce from "../assets/work/fcce-website-home-desktop.png";
import together from "../assets/work/together-app-home-screen.png";
import tpedals from "../assets/work/tpedals-reports-profit-loss.jpg";
import findex from "../assets/work/findex-dashboard.png";
import governance from "../assets/work/mw-governance-fig08-afrobarometer-vs-cpi.png";
import subsidy from "../assets/work/subsidy-suite-registration-summary.png";

export type WorkVisualKind = "screenshot" | "phone" | "chart" | "svg";

export type WorkVisual = {
  kind: WorkVisualKind;
  src?: ImageMetadata;
  alt: string;
};

export const workVisuals: Record<string, WorkVisual> = {
  fcce: {
    kind: "screenshot",
    src: fcce,
    alt: "FC Consulting Engineers website homepage on desktop",
  },
  together: {
    kind: "phone",
    src: together,
    alt: "Together Android app home screen with a demo greeting for Alex",
  },
  flowtower: {
    kind: "svg",
    alt: "FlowTower logistics control tower connecting shippers, operations, contractors and drivers",
  },
  "t-pedals": {
    kind: "chart",
    src: tpedals,
    alt: "T_Pedals fleet management Profit and Loss report with revenue, expenses and net profit",
  },
  findex: {
    kind: "chart",
    src: findex,
    alt: "Malawi Financial Inclusion Analysis live dashboard executive overview",
  },
  governance: {
    kind: "chart",
    src: governance,
    alt: "Figure 08 comparing Afrobarometer Malawi corruption perceptions and reported bribery with the TI Corruption Perceptions Index",
  },
  subsidy: {
    kind: "chart",
    src: subsidy,
    alt: "FISP Management System registration summary with cleaned seat, duplicate, and review counts",
  },
  sales: {
    kind: "svg",
    alt: "Sales method chart showing email at $19.40 per minute, about six times more efficient than phone calls",
  },
};
