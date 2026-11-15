export interface MarketingProject {
  id: string;
  title: string;
  clientName: string;
  category: "own" | "client";
  adType: "reels-shorts" | "video-ads" | "brand-promo";
  description: string;
  youtubeId: string; // 👈 শুধু YouTube Video বা Shorts-এর ID দাও
  aspectRatio: "vertical" | "landscape"; // 👈 Shorts হলে "vertical", নরমাল ভিডিও হলে "landscape"
  metrics?: string;
  tags: string[];
}

export const marketingProjectsData: MarketingProject[] = [
  {
    id: "mkt-01",
    title: "Grow Tech Official Brand Promo",
    clientName: "Grow Tech",
    category: "own",
    adType: "brand-promo",
    description:
      "High-energy promotional video crafted to showcase Grow Tech's full-stack web, mobile app, and game development capabilities.",
    youtubeId: "Z2pfVzJNOQw",
    aspectRatio: "vertical",
    metrics: "Brand Identity",
    tags: ["Motion Graphics", "Brand Video", "Sound Design"],
  },
  {
    id: "mkt-02",
    title: "Viral Instagram & YouTube Short",
    clientName: "Client Brand",
    category: "own",
    adType: "reels-shorts",
    description:
      "Fast-paced, beat-synced short-form video ad designed to hook viewers in the first 3 seconds and boost organic reach.",
    youtubeId: "n-NFiLtWJAA",
    aspectRatio: "vertical",
    metrics: "50K+ Views",
    tags: ["YouTube Shorts", "Hook Editing", "Color Grading"],
  },
  {
    id: "mkt-03",
    title: "Product Commercial Ad",
    clientName: "E-Commerce Store",
    category: "own",
    adType: "video-ads",
    description:
      "Conversion-focused video commercial highlighting product features with clean visual storytelling.",
    youtubeId: "odiePnzUJb8",
    aspectRatio: "vertical",
    metrics: "3.2x ROAS",
    tags: ["Video Ads", "Conversion", "Commercial"],
  },
  {
    id: "mkt-04",
    title: "Product Commercial Ad",
    clientName: "E-Commerce Store",
    category: "own",
    adType: "video-ads",
    description:
      "Conversion-focused video commercial highlighting product features with clean visual storytelling.",
    youtubeId: "JK9W_U99KhE",
    aspectRatio: "vertical",
    metrics: "3.2x ROAS",
    tags: ["Video Ads", "Conversion", "Commercial"],
  },
  {
    id: "mkt-05",
    title: "Product Commercial Ad",
    clientName: "E-Commerce Store",
    category: "own",
    adType: "video-ads",
    description:
      "Conversion-focused video commercial highlighting product features with clean visual storytelling.",
    youtubeId: "NMhwp-J-PmQ",
    aspectRatio: "vertical",
    metrics: "3.2x ROAS",
    tags: ["Video Ads", "Conversion", "Commercial"],
  },
];
