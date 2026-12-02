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

// 📺 তোমাদের নিজেদের সব ভিডিও এখন YouTube API থেকে অটোমেটিক আসবে!
// ভবিষ্যতে কোনো ক্লায়েন্টের কাজ পেলে শুধু নিচের অ্যারেতে যোগ করবে (category: "client" দিয়ে):
export const marketingProjectsData: MarketingProject[] = [
  // উদাহরণ (যখন ক্লায়েন্টের ভিডিও যোগ করবে):
  // {
  //   id: "client-01",
  //   title: "Client Promo Ad",
  //   clientName: "Client Shop Name",
  //   category: "client",
  //   adType: "reels-shorts",
  //   description: "Promotional reel created for client.",
  //   youtubeId: "VIDEO_ID_HERE",
  //   aspectRatio: "vertical",
  //   tags: ["Client Ad", "Reels"],
  // },
];
