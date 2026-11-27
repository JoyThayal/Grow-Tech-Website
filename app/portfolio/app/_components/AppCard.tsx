"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Download } from "lucide-react";
import { AppProject } from "../data";
import { RatingReview } from "@/components/hooks/rating/RatingModal";
import { useProjectReviews } from "@/components/hooks/useProjectReviews";
import { useApkSize } from "@/components/hooks/useApkSize";

interface AppCardProps {
  project: AppProject & {
    reviews?: RatingReview[];
  };
}

export default function AppCard({ project }: AppCardProps): React.ReactNode {
  const reviewSlug = `${project.slug}-app`;

  const { averageRating, totalDownloads } = useProjectReviews(
    reviewSlug,
    project.reviews,
    project.apkUrl,
  );

  const realAppSize = useApkSize(project.apkUrl, project.appSize);

  return (
    <Link
      href={`/portfolio/app/${project.slug}`}
      className="group flex flex-col p-2 sm:p-2.5 rounded-2xl hover:bg-white/5 transition-all duration-200 active:scale-95"
    >
      {/* 📱 Play Store Square App Icon */}
      <div className="relative w-full aspect-square rounded-[22%] overflow-hidden bg-slate-900 border border-white/10 shadow-md mb-2.5 group-hover:shadow-[0_8px_20px_rgba(6,182,212,0.18)] group-hover:border-cyan-400/40 transition-all">
        <Image
          src={`/app-images/${project.iconSrc || project.imageSrc}`}
          alt={project.highlightTitle}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 15vw"
        />

        {project.category === "client" && (
          <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-950/80 backdrop-blur-sm text-amber-300 border border-amber-400/20">
            Client
          </span>
        )}
      </div>

      {/* 📝 App Title, Rating, Downloads & Size */}
      <div className="px-0.5 space-y-0.5">
        <h3 className="text-xs sm:text-sm font-medium text-slate-100 truncate group-hover:text-cyan-300 transition-colors">
          {project.highlightTitle}
        </h3>

        {/* লাইন ১: Rating + Downloads */}
        <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-0.5 font-medium text-slate-300 shrink-0">
            {averageRating > 0 ? averageRating.toFixed(1) : "5.0"}
            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
          </span>

          <span className="text-slate-600">•</span>

          <span className="inline-flex items-center gap-0.5 text-emerald-400 font-medium truncate">
            <Download className="w-2.5 h-2.5 shrink-0" />
            <span>{totalDownloads}</span>
          </span>
        </div>

        {/* লাইন ২: Real App Size */}
        {realAppSize && (
          <p className="text-[10px] text-slate-500 font-mono">{realAppSize}</p>
        )}
      </div>
    </Link>
  );
}
