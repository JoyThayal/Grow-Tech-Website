import React, { Suspense } from "react";
import { getAllMarketingProjects } from "./fetchYouTubeVideos";
import MarketingUniverseClient from "./_components/MarketingUniverseClient";

export default async function MarketingUniversePage() {
  const allProjects = await getAllMarketingProjects();

  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <MarketingUniverseClient projects={allProjects} />
    </Suspense>
  );
}
