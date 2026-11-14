"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Play, Download } from "lucide-react";
import { AppProject } from "../data";
import RatingModal, {
  RatingReview,
} from "@/components/hooks/rating/RatingModal";
import { useProjectReviews } from "@/components/hooks/useProjectReviews";
import ProjectRatingTrigger from "@/components/hooks/rating/ProjectRatingTrigger";

interface AppCardProps {
  project: AppProject & {
    slug?: string;
    reviews?: RatingReview[];
  };
  onViewLive: (videoUrl: string) => void;
}

export default function AppCard({
  project,
  onViewLive,
}: AppCardProps): React.ReactNode {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  const projectSlug =
    project.slug || project.title.toLowerCase().replace(/\s+/g, "-") + "-app";

  const {
    isModalOpen,
    setIsModalOpen,
    user,
    hasDownloaded,
    reviewsList,
    totalReviews,
    averageRating,
    handleDownload,
    handleLoginRedirect,
    handleSubmitRating,
  } = useProjectReviews(projectSlug, project.reviews, project.apkUrl);

  const hasUserRated = Boolean(
    user?.id && reviewsList.some((r) => r.userId === user.id),
  );

  // 🚀 লগইন শেষে ফিরে আসলে: যদি ডাউনলোড করার জন্য গিয়ে থাকে, তবে রেটিং পপআপ বন্ধ করে সরাসরি ডাউনলোড হবে
  useEffect(() => {
    if (typeof window === "undefined") return;

    const pendingDownloadProject = sessionStorage.getItem(
      "pending_download_slug",
    );

    // ইউজার লগইন হয়ে ফিরে এসেছে এবং এই প্রজেক্টের জন্যই ডাউনলোড পেন্ডিং ছিল
    if (user && pendingDownloadProject === projectSlug) {
      // ❌ রেটিং পপআপ যাতে না খোলে তা নিশ্চিত করা
      setIsModalOpen(false);

      // 🧹 স্টোরেজ ক্লিন করা
      sessionStorage.removeItem("pending_download_slug");

      // ✅ সরাসরি এপিকে ডাউনলোড শুরু
      handleDownload();
    }
  }, [user, projectSlug, handleDownload, setIsModalOpen]);

  // 🛡️ Get App বাটনে ক্লিক হ্যান্ডলার
  const onGetAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOverlayVisible(false);

    if (!user) {
      // 📌 মনে রাখা হলো যে ইউজার ডাউনলোড করার জন্যই লগইন করতে যাচ্ছে
      if (typeof window !== "undefined") {
        sessionStorage.setItem("pending_download_slug", projectSlug);
      }
      handleLoginRedirect();
      return;
    }

    // লগইন অলরেডি থাকলে সরাসরি ডাউনলোড
    handleDownload();
  };

  // 🌟 রেটিং পপআপের সাইন-ইন ক্লিক
  const onRatingLoginClick = () => {
    // রেটিংয়ের জন্য গেলে ডাউনলোডের ফ্ল্যাগ ক্লিয়ার রাখা
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("pending_download_slug");
    }
    handleLoginRedirect();
  };

  return (
    <>
      <div
        onClick={() => setIsOverlayVisible((prev) => !prev)}
        className="rounded-3xl bg-[#ffffff08] border border-[#ffffff14] p-5 flex flex-col justify-between transition-all duration-300 hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] group cursor-pointer"
      >
        <div>
          {/* Image Box */}
          <div className="relative w-full aspect-16/10 rounded-2xl overflow-hidden bg-slate-900 mb-5">
            <div className="absolute inset-0 bg-[#ffffff10] animate-pulse z-0" />
            <Image
              src={`/app-images/${project.imageSrc}`}
              alt={project.title}
              fill
              className={`object-cover transition-all duration-500 z-10 ${
                isOverlayVisible ? "scale-105" : "scale-100"
              } md:group-hover:scale-105`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Hover/Tap Action Buttons */}
            <div
              className={`absolute inset-0 z-20 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center gap-3 p-4 transition-opacity duration-300 ${
                isOverlayVisible
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              } md:opacity-0 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto`}
            >
              {project.videoUrl && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewLive(project.videoUrl!);
                    setIsOverlayVisible(false);
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 text-slate-950 font-bold text-xs hover:bg-cyan-300 transition-all shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>View Live</span>
                </button>
              )}

              {project.apkUrl && (
                <button
                  type="button"
                  onClick={onGetAppClick}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 border border-white/20 text-white font-bold text-xs hover:bg-slate-700 transition-all shadow-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Get App</span>
                </button>
              )}
            </div>
          </div>

          {/* Title & Features */}
          <h3 className="cabinet text-xl font-bold text-white mb-4">
            {project.title}{" "}
            <span className={`${project.highlightColor} font-extrabold`}>
              {project.highlightTitle}
            </span>
          </h3>

          <div className="mb-6">
            <p className="text-cyan-400 text-[11px] font-bold tracking-wider uppercase mb-3">
              KEY FEATURES:
            </p>
            <ul className="space-y-2">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-slate-300 text-xs leading-snug"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 🌟 Unified Clean Rating Action */}
        <div className="pt-3 border-t border-[#ffffff0f]">
          <ProjectRatingTrigger
            totalReviews={totalReviews}
            averageRating={averageRating}
            hasUserRated={hasUserRated}
            onOpenModal={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      {/* 🌟 Rating Modal */}
      <RatingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectTitle={project.title}
        averageRating={averageRating}
        totalReviews={totalReviews}
        reviews={reviewsList}
        isLoggedIn={!!user}
        currentUserId={user?.id}
        requireDownload={true}
        hasDownloaded={hasDownloaded}
        onDownloadClick={handleDownload}
        onLoginClick={onRatingLoginClick}
        onSubmitRating={handleSubmitRating}
      />
    </>
  );
}
