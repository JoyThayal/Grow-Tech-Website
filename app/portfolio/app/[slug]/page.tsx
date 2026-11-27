"use client";

import React, { use, useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Play,
  Star,
  Check,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  X,
  Maximize2,
  MessageSquarePlus,
} from "lucide-react";
import { completedAppProjects } from "../data";
import VideoModal from "../_components/VideoModal";
import RatingModal from "@/components/hooks/rating/RatingModal";
import { useProjectReviews } from "@/components/hooks/useProjectReviews";
import { useApkSize } from "@/components/hooks/useApkSize";

export default function AppDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const project = completedAppProjects.find((p) => p.slug === slug);

  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState<
    number | null
  >(null);

  if (!project) {
    notFound();
  }

  const screenshots = project.screenshots || [];
  const realAppSize = useApkSize(project.apkUrl, project.appSize);

  // ডানপাশের সাইডবারে দেখানোর জন্য বাকি অ্যাপগুলো
  const moreApps = completedAppProjects
    .filter((p) => p.slug !== slug)
    .slice(0, 4);

  const reviewSlug = `${project.slug}-app`;

  const {
    isModalOpen,
    setIsModalOpen,
    user,
    hasDownloaded,
    totalDownloads,
    reviewsList,
    totalReviews,
    averageRating,
    handleDownload,
    handleLoginRedirect,
    handleSubmitRating,
  } = useProjectReviews(reviewSlug, undefined, project.apkUrl);

  const hasUserRated = Boolean(
    user?.id && reviewsList.some((r) => r.userId === user.id),
  );

  // 📊 Play Store-এর মতো 5★ থেকে 1★ রেটিং ব্রেকডাউন ক্যালকুলেশন
  const ratingBreakdown = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } as Record<number, number>;
    reviewsList.forEach((r) => {
      const star = Math.round(r.rating);
      if (star >= 1 && star <= 5) {
        counts[star] = (counts[star] || 0) + 1;
      }
    });
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts[star],
      percentage: totalReviews > 0 ? (counts[star] / totalReviews) * 100 : 0,
    }));
  }, [reviewsList, totalReviews]);

  const displayRating = averageRating > 0 ? averageRating.toFixed(1) : "5.0";
  const numericRating = averageRating > 0 ? averageRating : 5;

  // লগইন শেষে ফিরে আসলে সরাসরি APK ডাউনলোড
  useEffect(() => {
    if (typeof window === "undefined") return;
    const pendingDownloadProject = sessionStorage.getItem(
      "pending_download_slug",
    );
    if (user && pendingDownloadProject === reviewSlug) {
      setIsModalOpen(false);
      sessionStorage.removeItem("pending_download_slug");
      handleDownload();
    }
  }, [user, reviewSlug, handleDownload, setIsModalOpen]);

  const onGetAppClick = () => {
    if (!user) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("pending_download_slug", reviewSlug);
      }
      handleLoginRedirect();
      return;
    }
    handleDownload();
  };

  const onRatingLoginClick = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("pending_download_slug");
    }
    handleLoginRedirect();
  };

  const handleNextScreenshot = () => {
    if (activeScreenshotIndex === null || screenshots.length === 0) return;
    setActiveScreenshotIndex((activeScreenshotIndex + 1) % screenshots.length);
  };

  const handlePrevScreenshot = () => {
    if (activeScreenshotIndex === null || screenshots.length === 0) return;
    setActiveScreenshotIndex(
      (activeScreenshotIndex - 1 + screenshots.length) % screenshots.length,
    );
  };

  return (
    <main className="min-h-screen bg-[#060b19] text-slate-100 px-4 sm:px-8 lg:px-12 py-6 sm:py-12 overflow-x-hidden">
      {/* 🌐 Responsive Play Store Container */}
      <div className="mx-auto w-full max-w-7xl">
        {/* 🔙 Back Link */}
        <Link
          href="/portfolio/app"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors mb-5 sm:mb-8 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Apps</span>
        </Link>

        {/* 1️⃣ Responsive Play Store Hero Header */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-white/8">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
            {/* App Square Icon */}
            <div className="relative w-18 h-18 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shrink-0 shadow-lg">
              <Image
                src={`/app-images/${project.iconSrc || project.imageSrc}`}
                alt={project.highlightTitle}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 72px, 96px"
              />
            </div>

            {/* App Title & Subtitle */}
            <div className="min-w-0 flex-1 space-y-1 sm:space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-cyan-400">
                <span>
                  {project.category === "own" ? "Grow Tech" : "Client Build"}
                </span>
                {project.appCategory && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">
                      {project.appCategory}
                    </span>
                  </>
                )}
                {project.version && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="font-mono text-slate-500">
                      {project.version}
                    </span>
                  </>
                )}
              </div>

              <h1 className="cabinet text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug wrap-break-word">
                {project.title}{" "}
                <span className={project.highlightColor}>
                  {project.highlightTitle}
                </span>
              </h1>

              {/* 💻 Desktop/Tablet Metrics Strip */}
              <div className="hidden sm:flex items-center gap-5 pt-1 text-xs sm:text-sm text-slate-400">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-slate-100 font-bold">
                    <span>{displayRating}</span>
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {totalReviews} reviews
                  </span>
                </div>

                <span className="h-7 w-px bg-white/10" />

                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-slate-100 font-bold">
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{totalDownloads}</span>
                  </div>
                  <span className="text-[11px] text-slate-500">Downloads</span>
                </div>

                {realAppSize && (
                  <>
                    <span className="h-7 w-px bg-white/10" />
                    <div className="flex flex-col">
                      <span className="text-slate-100 font-bold">
                        {realAppSize}
                      </span>
                      <span className="text-[11px] text-slate-500">Size</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 📱 Mobile 3-Column Metrics Strip */}
          <div className="grid grid-cols-3 sm:hidden py-3 px-2 rounded-2xl bg-white/3 border border-white/6 text-center">
            <div className="flex flex-col items-center justify-center border-r border-white/10">
              <div className="flex items-center gap-1 text-xs font-bold text-slate-100">
                <span>{displayRating}</span>
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              </div>
              <span className="text-[10px] text-slate-500 mt-0.5">
                {totalReviews} reviews
              </span>
            </div>

            <div className="flex flex-col items-center justify-center border-r border-white/10">
              <div className="flex items-center gap-1 text-xs font-bold text-slate-100">
                <Download className="w-3 h-3 text-emerald-400" />
                <span>{totalDownloads}</span>
              </div>
              <span className="text-[10px] text-slate-500 mt-0.5">
                Downloads
              </span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-slate-100">
                {realAppSize || "Android"}
              </span>
              <span className="text-[10px] text-slate-500 mt-0.5">Size</span>
            </div>
          </div>

          {/* 🎯 Action Buttons */}
          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
            {project.apkUrl && (
              <button
                type="button"
                onClick={onGetAppClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-3 rounded-full bg-[#4AEDD9] hover:bg-[#22c5b2] text-slate-950 font-bold text-xs sm:text-sm transition-all cursor-pointer active:scale-95 shadow-[0_0_20px_rgba(74,237,217,0.25)]"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Install APK</span>
              </button>
            )}

            {project.videoUrl && (
              <button
                type="button"
                onClick={() => setSelectedVideo(project.videoUrl!)}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-white/6 hover:bg-white/12 border border-white/10 text-white font-semibold text-xs sm:text-sm transition-all cursor-pointer ${
                  !project.apkUrl ? "col-span-2" : ""
                }`}
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>Watch Demo</span>
              </button>
            )}
          </div>
        </header>

        {/* 2️⃣ Play Store Responsive Two-Column Layout */}
        <div className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* 👈 Left Main Column (Media, Screenshots, About, Features, Ratings) */}
          <div className="lg:col-span-8 space-y-7 sm:space-y-10 min-w-0">
            {/* Banner / Video Preview */}
            <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900/80 border border-white/8">
              <Image
                src={`/app-images/${project.imageSrc}`}
                alt={`${project.title} ${project.highlightTitle}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
              />
              {project.videoUrl && (
                <button
                  type="button"
                  onClick={() => setSelectedVideo(project.videoUrl!)}
                  aria-label="Play app demo video"
                  className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/40 transition-colors group cursor-pointer"
                >
                  <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/95 text-slate-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                  </div>
                </button>
              )}
            </div>

            {/* 📱 Play Store Horizontal App Screenshots Gallery */}
            {screenshots.length > 0 && (
              <div className="space-y-3.5 pb-6 sm:pb-8 border-b border-white/8">
                <div className="flex items-center justify-between">
                  <h2 className="cabinet text-base sm:text-xl font-bold text-white">
                    App screenshots
                  </h2>
                  <span className="text-xs text-slate-400">
                    {screenshots.length} screens
                  </span>
                </div>

                <div className="flex gap-3.5 sm:gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                  {screenshots.map((shotUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveScreenshotIndex(idx)}
                      className="relative w-40 sm:w-48 aspect-9/19 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-cyan-400/50 shrink-0 snap-start group cursor-pointer transition-all"
                    >
                      <Image
                        src={shotUrl}
                        alt={`${project.highlightTitle} screenshot ${idx + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 160px, 192px"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* About this app */}
            <div className="space-y-2.5 sm:space-y-3 pb-6 sm:pb-8 border-b border-white/8">
              <h2 className="cabinet text-base sm:text-xl font-bold text-white">
                About this app
              </h2>
              <p className="garet text-xs sm:text-base text-slate-300 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Features */}
            <div className="space-y-3.5 sm:space-y-4 pb-6 sm:pb-8 border-b border-white/8">
              <h2 className="cabinet text-base sm:text-xl font-bold text-white">
                Key features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 sm:gap-y-3.5">
                {project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-300"
                  >
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 sm:mt-1" />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ⭐ Compact Play Store Style Ratings & Reviews Section */}
            <div className="space-y-4">
              {/* Header + Compact Rate Button */}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="cabinet text-base sm:text-lg font-bold text-white">
                    Ratings & reviews
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    Verified feedback from people who tested the build
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-cyan-400/10 hover:bg-cyan-400/20 border border-cyan-400/30 text-cyan-300 text-xs font-semibold transition-all cursor-pointer active:scale-95 shrink-0"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>{hasUserRated ? "Your Review" : "Rate app"}</span>
                </button>
              </div>

              {/* 📊 Compact Side-by-Side Score + 5-1 Progress Bars (Mobile & Desktop) */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.025] border border-white/8 grid grid-cols-12 gap-3 sm:gap-5 items-center">
                {/* বামপাশে কম্প্যাক্ট বড় স্কোর */}
                <div className="col-span-4 sm:col-span-3 flex flex-col items-center justify-center border-r border-white/8 pr-2.5 sm:pr-4">
                  <span className="cabinet text-3xl sm:text-4xl font-bold text-white leading-none">
                    {displayRating}
                  </span>

                  <div className="flex items-center gap-0.5 mt-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${
                          star <= Math.round(numericRating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-600"
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-[10px] sm:text-[11px] text-slate-400 mt-1">
                    {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
                  </span>
                </div>

                {/* ডানপাশে চিকন ৫ থেকে ১ স্টারের প্রগ্রেস বার */}
                <div className="col-span-8 sm:col-span-9 space-y-1 sm:space-y-1.5">
                  {ratingBreakdown.map(({ star, count, percentage }) => (
                    <div
                      key={star}
                      className="flex items-center gap-2 sm:gap-2.5 text-[11px]"
                    >
                      <div className="flex items-center gap-0.5 w-6 shrink-0 text-slate-300 font-medium">
                        <span>{star}</span>
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      </div>

                      <div className="flex-1 h-1.5 rounded-full bg-white/8 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-400 transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <span className="w-4 text-right text-[10px] text-slate-400 font-mono">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 💬 সাম্প্রতিক ২টি রিভিউ প্রিভিউ (Compact) */}
              {reviewsList.length > 0 && (
                <div className="space-y-2.5">
                  {reviewsList.slice(0, 2).map((review, index) => (
                    <div
                      key={review.id || index}
                      className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/6 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-[11px] font-bold text-cyan-300">
                            {(review.userName || "U").charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs font-semibold text-slate-200">
                            {review.userName || "Verified Tester"}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-[11px] font-bold">
                          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                          <span>{review.rating}</span>
                        </div>
                      </div>

                      {review.comment && (
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}

                  {reviewsList.length > 2 && (
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer pt-0.5"
                    >
                      See all {totalReviews} reviews →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 👉 Right Sidebar (App Info + More Apps) */}
          <aside className="lg:col-span-4 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/8 lg:pl-8 space-y-7 sm:space-y-8">
            {/* App Technical Info */}
            <div className="space-y-3.5 sm:space-y-4 pb-6 sm:pb-8 border-b border-white/8">
              <h3 className="cabinet text-base font-bold text-white">
                App info
              </h3>

              <dl className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Total Downloads</dt>
                  <dd className="text-emerald-400 font-semibold">
                    {totalDownloads}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Platform</dt>
                  <dd className="text-slate-200 font-medium">Android (APK)</dd>
                </div>

                {realAppSize && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Download Size</dt>
                    <dd className="text-slate-200 font-medium">
                      {realAppSize}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="pt-1 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verified Grow Tech release</span>
              </div>
            </div>

            {/* More Apps by Grow Tech */}
            {moreApps.length > 0 && (
              <div className="space-y-3.5 sm:space-y-4">
                <h3 className="cabinet text-base font-bold text-white">
                  More apps by Grow Tech
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-3">
                  {moreApps.map((item) => (
                    <Link
                      key={item.id}
                      href={`/portfolio/app/${item.slug}`}
                      className="flex items-center gap-3.5 p-2 -mx-2 rounded-xl hover:bg-white/5 active:bg-white/8 transition-colors group"
                    >
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                        <Image
                          src={`/app-images/${item.iconSrc || item.imageSrc}`}
                          alt={item.highlightTitle}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate group-hover:text-cyan-300 transition-colors">
                          {item.highlightTitle}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {item.appCategory || item.title}
                        </p>
                      </div>

                      <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* 🖼️ Full-Screen Screenshot Lightbox Modal */}
        {activeScreenshotIndex !== null &&
          screenshots[activeScreenshotIndex] && (
            <div
              onClick={() => setActiveScreenshotIndex(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4"
            >
              <button
                type="button"
                onClick={() => setActiveScreenshotIndex(null)}
                aria-label="Close screenshot preview"
                className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevScreenshot();
                    }}
                    aria-label="Previous screenshot"
                    className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextScreenshot();
                    }}
                    aria-label="Next screenshot"
                    className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              <div
                onClick={(e) => e.stopPropagation()}
                className="relative h-[82vh] aspect-9/19 rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl"
              >
                <Image
                  src={screenshots[activeScreenshotIndex]}
                  alt={`${project.highlightTitle} preview`}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>

              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white/10 text-xs text-slate-200 font-medium">
                {activeScreenshotIndex + 1} / {screenshots.length}
              </div>
            </div>
          )}

        {/* 🎬 Video Modal */}
        <VideoModal
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoUrl={selectedVideo || ""}
        />

        {/* 🌟 Rating Modal */}
        <RatingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          projectTitle={`${project.title} ${project.highlightTitle}`}
          averageRating={averageRating}
          totalReviews={totalReviews}
          reviews={reviewsList}
          isLoggedIn={!!user}
          currentUserId={user?.id}
          requireDownload={true}
          hasDownloaded={hasDownloaded}
          hideSummary={true}
          onDownloadClick={handleDownload}
          onLoginClick={onRatingLoginClick}
          onSubmitRating={handleSubmitRating}
        />
      </div>
    </main>
  );
}
