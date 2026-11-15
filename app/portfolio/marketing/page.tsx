"use client";

import React, { Suspense, useTransition, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Briefcase, Boxes, Layers } from "lucide-react";
import { marketingProjectsData } from "./data";
import MarketingHeader from "./_components/MarketingHeader";
import MarketingAdCard from "./_components/MarketingAdCard";
import PortfolioTabs from "../_components/PortfolioTabs";
import UniverseFilterBar, {
  FilterTabItem,
  FilterOptionItem,
} from "@/components/ui/UniverseFilterBar";

// 🏷️ ১. সোর্স ট্যাব
const MARKETING_TABS: readonly FilterTabItem<"all" | "own" | "client">[] = [
  {
    id: "all",
    label: "All",
    fullLabel: "All Campaigns",
    icon: Layers,
  },
  {
    id: "own",
    label: "Grow Tech",
    fullLabel: "Grow Tech Promos",
    icon: Boxes,
  },
  {
    id: "client",
    label: "Clients",
    fullLabel: "Client Ads",
    icon: Briefcase,
  },
] as const;

// 🎯 ২. অ্যাড টাইপ অনুযায়ী ফিল্টার অপশনসমূহ
const AD_TYPE_OPTIONS: readonly FilterOptionItem[] = [
  {
    id: "all",
    label: "All Ad Formats",
    desc: "Show all video commercials, reels, and campaigns",
  },
  {
    id: "reels-shorts",
    label: "Reels & Shorts",
    desc: "High-retention vertical edits for Instagram & YouTube",
  },
  {
    id: "video-ads",
    label: "Meta & Google Video Ads",
    desc: "Conversion-focused performance ad creatives",
  },
  {
    id: "brand-promo",
    label: "Brand Commercials",
    desc: "Promotional videos & motion graphics showcases",
  },
] as const;

type TabType = (typeof MARKETING_TABS)[number]["id"];

function MarketingUniverseContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const currentTabParam = searchParams.get("tab");
  const activeTab: TabType =
    currentTabParam === "own" || currentTabParam === "client"
      ? currentTabParam
      : "all";

  const selectedAdType = searchParams.get("type") || "all";

  const handleTabChange = (tabId: TabType) => {
    if (tabId === activeTab) return;

    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (tabId === "all") {
        params.delete("tab");
      } else {
        params.set("tab", tabId);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  };

  const handleAdTypeChange = (typeId: string) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (typeId === "all") {
        params.delete("type");
      } else {
        params.set("type", typeId);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  };

  const filteredProjects = useMemo(() => {
    return marketingProjectsData.filter((project) => {
      const matchesTab = activeTab === "all" || project.category === activeTab;
      const matchesType =
        selectedAdType === "all" || project.adType === selectedAdType;

      return matchesTab && matchesType;
    });
  }, [activeTab, selectedAdType]);

  return (
    <div className="w-full min-h-screen text-white px-2 sm:px-4 py-8 sm:py-12 overflow-hidden">
      {/* 🌐 কোনো max-w নেই! একদম পিন্টারেস্টের মতো ফুল-উইডথ এজ-টু-এজ কন্টেইনার */}
      <div className="w-full">
        <PortfolioTabs />
        <MarketingHeader />

        <UniverseFilterBar
          tabs={MARKETING_TABS}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          options={AD_TYPE_OPTIONS}
          selectedOption={selectedAdType}
          onOptionChange={handleAdTypeChange}
          filterLabel="Format"
          layoutId="activeMarketingUniverseTabPill"
        />

        {/* 🎯 হুবহু পিন্টারেস্টের মতো ৬ কলামের এজ-টু-এজ Masonry গ্রিড */}
        <div className="mb-16 sm:mb-20">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key={`${activeTab}-${selectedAdType}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-3 sm:gap-4"
              >
                {filteredProjects.map((project) => (
                  <MarketingAdCard key={project.id} project={project} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mx-auto max-w-7xl flex flex-col items-center justify-center py-16 sm:py-20 text-center border border-dashed border-[#ffffff15] rounded-3xl bg-[#ffffff03] backdrop-blur-sm px-4"
              >
                <div className="p-3.5 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 mb-4 text-cyan-400">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <p className="text-slate-200 font-semibold text-sm sm:text-base">
                  No ad campaigns found
                </p>
                <p className="text-slate-500 text-xs mt-1.5 max-w-xs mx-auto">
                  Try switching tabs or resetting the ad format filter to view
                  more work.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function MarketingUniversePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <MarketingUniverseContent />
    </Suspense>
  );
}
