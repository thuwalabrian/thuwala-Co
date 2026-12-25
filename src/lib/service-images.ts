import type { ImageMetadata } from "astro";
import brandDocuments from "../assets/services/service-brand-documents.jpg";
import dataAnalytics from "../assets/services/service-data-analytics.jpg";
import opsSupport from "../assets/services/service-ops-support.jpg";
import startupCareer from "../assets/services/service-startup-career.jpg";
import trainingStrategy from "../assets/services/service-training-strategy.jpg";
import webDigital from "../assets/services/service-web-digital.jpg";

export type ServiceImage = {
  src: ImageMetadata;
  alt: string;
};

export const serviceImages = {
  ops: {
    src: opsSupport,
    alt: "Navy notebook, laptop and gold pen on a sunlit oak desk",
  },
  data: {
    src: dataAnalytics,
    alt: "Laptop analytics dashboard with notebooks and a pen on a stone table",
  },
  brand: {
    src: brandDocuments,
    alt: "Navy folder, brand booklet and stationery arranged on limestone",
  },
  web: {
    src: webDigital,
    alt: "Desktop workspace with a design layout on screen against a navy wall",
  },
  training: {
    src: trainingStrategy,
    alt: "Boardroom table set with notebooks for a training and strategy session",
  },
  startup: {
    src: startupCareer,
    alt: "Career portfolio, laptop and brass lamp on a wooden desk",
  },
} as const satisfies Record<string, ServiceImage>;

export const pathImages: Record<string, ServiceImage> = {
  "01": serviceImages.ops,
  "02": serviceImages.data,
  "03": serviceImages.brand,
};
