"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import { MarketingProject } from "../data";

interface MarketingAdCardProps {
  project: MarketingProject;
}

export default function MarketingAdCard({ project }: MarketingAdCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`;

  return (
    <div className="break-inside-avoid mb-4 sm:mb-5 group flex flex-col">
      {/* 🎬 ক্লিন রাউন্ডেড পিন্টারেস্ট ভিডিও ফ্রেম */}
      <div
        className={`relative w-full rounded-2xl overflow-hidden bg-slate-900 shadow-md transition-all duration-300 group-hover:shadow-[0_12px_30px_rgba(6,182,212,0.2)] ${
          project.aspectRatio === "vertical" ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {!isPlaying ? (
          <div
            onClick={() => setIsPlaying(true)}
            className="relative w-full h-full cursor-pointer"
          >
            <img
              src={thumbnailUrl}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* হালকা হোভার শেড */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

            {/* ওপরে এক কোণায় মিনিমাল ব্যাজ (শুধু হোভার করলে আরও স্পষ্ট হবে) */}
            <div className="absolute top-2.5 left-2.5 z-10">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/60 backdrop-blur-md text-white/90">
                {project.category === "own" ? "Grow Tech" : project.clientName}
              </span>
            </div>

            {/* মাঝখানে স্লিক মিনিমাল প্লে বাটন */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            </div>
          </div>
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={project.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )}
      </div>

      {/* 📝 ভিডিওর ঠিক নিচে পিন্টারেস্টের মতো ১ লাইনের ক্লিন টাইটেল ও ছোট সাব-টেক্সট */}
      <div className="pt-2 px-1">
        <h3 className="text-xs sm:text-sm font-semibold text-slate-100 line-clamp-1 group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
          {project.description}
        </p>
      </div>
    </div>
  );
}
