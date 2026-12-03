import type { Metadata } from "next";
import React, { Suspense } from "react";
import { getAllMarketingProjects } from "./fetchYouTubeVideos";
import MarketingUniverseClient from "./_components/MarketingUniverseClient";

export const metadata: Metadata = {
  title:
    "Digital Marketing Portfolio | Promotional Reels, Posters & Ad Campaigns — Grow Tech",
  description:
    "Explore promotional video Reels, social media poster designs, brand videos, and local Meta/Google ad campaigns created by Grow Tech Digital Solutions in Madhyamgram, Kolkata.",
  keywords: [
    "Digital Marketing Portfolio Kolkata",
    "Promotional Reels Video Showcase Madhyamgram",
    "Social Media Poster Design Portfolio",
    "Local Business Ad Campaigns West Bengal",
    "Grow Tech Digital Marketing Work",
  ],
  alternates: {
    canonical: "/portfolio/marketing",
  },
  openGraph: {
    title: "Digital Marketing Portfolio | Grow Tech Digital Solutions",
    description:
      "Watch our promotional video Reels, brand showcases, and creative social media campaigns built to grow local businesses.",
    url: "https://digitalsolutions.thegrowtech.in/portfolio/marketing",
  },
};

export default async function MarketingUniversePage() {
  const allProjects = await getAllMarketingProjects();

  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <MarketingUniverseClient projects={allProjects} />
    </Suspense>
  );
}
