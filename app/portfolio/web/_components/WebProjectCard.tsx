"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Sparkles, Briefcase, Boxes, Building2, Wrench } from "lucide-react";
import { WebProject } from "../data";
import RatingModal, {
  RatingReview,
} from "@/components/hooks/rating/RatingModal";
import { useProjectReviews } from "@/components/hooks/useProjectReviews";
import ProjectRatingTrigger from "@/components/hooks/rating/ProjectRatingTrigger";
import ProjectBrowserMockup from "./ProjectBrowserMockup";

interface WebProjectCardProps {
  project: WebProject & {
    slug?: string;
    reviews?: RatingReview[];
  };
}

const PACKAGE_STYLES: Record<string, { label: string; style: string }> = {
  "single-page": {
    label: "Single Page",
    style: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  "multi-page": {
    label: "Multi Page",
    style: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  "dynamic-portal": {
    label: "Dynamic Portal",
    style:
      "text-amber-300 bg-amber-500/10 border-amber-500/20 shadow-[0_0_12px_rgba(245,158,11,0.2)]",
  },
  "redesign-upgrade": {
    label: "Redesign",
    style: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
};

// ✅ নতুন ক্যাটাগরি ব্যাজ স্টাইল (Business Site vs Web Tool)
const CATEGORY_STYLES: Record<
  "business-site" | "web-tool",
  { label: string; style: string; Icon: React.ElementType }
> = {
  "business-site": {
    label: "Business",
    style: "text-teal-300 bg-teal-500/10 border-teal-500/20",
    Icon: Building2,
  },
  "web-tool": {
    label: "Web Tool",
    style: "text-rose-300 bg-rose-500/10 border-rose-500/20",
    Icon: Wrench,
  },
};

export default function WebProjectCard({
  project,
}: WebProjectCardProps): React.ReactNode {
  const [isOpen, setIsOpen] = useState(false);
  const projectSlug =
    project.slug || project.title.toLowerCase().replace(/\s+/g, "-");

  // ⚡ Visit Tracking
  const hasVisited = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      return () => window.removeEventListener("storage", callback);
    },
    () => localStorage.getItem(`visited_${projectSlug}`) === "true",
    () => false,
  );

  const {
    isModalOpen,
    setIsModalOpen,
    user,
    reviewsList,
    totalReviews,
    averageRating,
    handleLoginRedirect,
    handleSubmitRating,
  } = useProjectReviews(projectSlug, project.reviews);

  const hasUserRated = Boolean(
    user?.id && reviewsList.some((r) => r.userId === user.id),
  );

  const handleSiteVisit = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(`visited_${projectSlug}`, "true");
      window.dispatchEvent(new Event("storage"));
    }
    window.open(project.liveUrl, "_blank", "noopener,noreferrer");
  };

  const currentPackage = project.packageId
    ? PACKAGE_STYLES[project.packageId]
    : null;

  const currentCategory = project.category
    ? CATEGORY_STYLES[project.category]
    : null;
  const CategoryIcon = currentCategory?.Icon;

  return (
    <>
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-full rounded-2xl bg-[#ffffff08] border border-[#ffffff14] p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 hover:border-[#c9a86a]/40 hover:shadow-[0_0_30px_rgba(201,168,106,0.12)] group cursor-pointer"
      >
        {/* 💻 ব্রাউজার মোকআপ */}
        <ProjectBrowserMockup
          title={project.title}
          imageSrc={project.imageSrc}
          videoUrl={project.videoUrl}
          packageName={project.packageName || currentPackage?.label}
          packageStyle={currentPackage?.style}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          onVisit={handleSiteVisit}
        />

        {/* ℹ️ Info Section */}
        <div className="flex flex-col flex-1 justify-between px-0.5 pt-1">
          <div>
            {/* ১. উপরের সারি: শুধুমাত্র Source এবং Category */}
            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
              {project.source === "client" ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">
                  <Briefcase className="w-2.5 h-2.5" /> Client
                </span>
              ) : project.source === "own" ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                  <Sparkles className="w-2.5 h-2.5" /> Grow Tech
                </span>
              ) : project.source === "demo" ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-indigo-300 bg-indigo-400/10 px-2 py-0.5 rounded border border-indigo-400/20">
                  <Boxes className="w-2.5 h-2.5" /> Demo
                </span>
              ) : null}

              {currentCategory && CategoryIcon && (
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded border ${currentCategory.style}`}
                >
                  <CategoryIcon className="w-2.5 h-2.5" />
                  {currentCategory.label}
                </span>
              )}
            </div>

            {/* প্রজেক্টের নাম */}
            <h3 className="cabinet text-lg sm:text-xl font-bold text-white group-hover:text-[#c9a86a] transition-colors duration-300 leading-snug mb-1.5 line-clamp-1">
              {project.title}
            </h3>

            {/* প্রজেক্টের সংক্ষিপ্ত বিবরণ */}
            <p className="garet text-slate-400 text-xs leading-relaxed line-clamp-2 mb-3.5">
              {project.description}
            </p>
          </div>

          <div>
            {/* ২. নিচের আলাদা সারি: সম্পূর্ণ Tech Stack ট্যাগগুলো */}
            {project.techStack && project.techStack.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono text-[#c9a86a]/90 bg-[#c9a86a]/10 px-2 py-0.5 rounded border border-[#c9a86a]/20"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
                    +{project.techStack.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* রেটিং সেকশন */}
            <div
              className="pt-3 border-t border-[#ffffff0f]"
              onClick={(e) => e.stopPropagation()}
            >
              <ProjectRatingTrigger
                totalReviews={totalReviews}
                averageRating={averageRating}
                hasUserRated={hasUserRated}
                onOpenModal={() => setIsModalOpen(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <RatingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectTitle={project.title}
        averageRating={averageRating}
        totalReviews={totalReviews}
        reviews={reviewsList}
        isLoggedIn={!!user}
        currentUserId={user?.id}
        requireVisit={true}
        hasVisited={hasVisited}
        onVisitClick={handleSiteVisit}
        onLoginClick={handleLoginRedirect}
        onSubmitRating={handleSubmitRating}
      />
    </>
  );
}