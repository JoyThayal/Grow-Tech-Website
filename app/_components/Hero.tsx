"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { motion } from "motion/react";
import { Laptop, Smartphone, Gamepad2, TrendingUp } from "lucide-react";

const showcaseItems = [
  {
    id: "01",
    tag: "Web Systems",
    title: "Next.js & Cloud Platforms",
    desc: "Custom high-converting web apps engineered for speed.",
    icon: Laptop,
    image: "/images/hero-web.png",
    src: "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1794587183/535fd0e40bc7e789bc54d1e9d5039b63_720w.mp4",
  },
  {
    id: "02",
    tag: "Mobile Apps",
    title: "Native Android & Flutter",
    desc: "Ultra-responsive mobile experiences with clean architecture.",
    icon: Smartphone,
    image: "/images/hero-app.png",
    src: "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1794587182/b764c237f7b5b718f3f2da04daf70a4c_720w.mp4",
  },
  {
    id: "03",
    tag: "Game Development",
    title: "Unity 3D & Interactive Games",
    desc: "Immersive physics, graphics, and addictive gameplay loops.",
    icon: Gamepad2,
    image: "/images/hero-game.png",
    src: "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1794587190/0474793c00883a96567ca3d3b589a6ce_t4.mp4",
  },
  {
    id: "04",
    tag: "Digital Growth",
    title: "Data-Driven Marketing",
    desc: "Targeted campaigns and funnels that maximize conversion.",
    icon: TrendingUp,
    image: "/images/hero-marketing.png",
    src: "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1794639102/gemini_generated_video_fc9fa524.mp4",
  },
];

export default function EditorialShowcaseHero() {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % showcaseItems.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="relative min-h-auto w-full flex flex-col justify-between overflow-hidden px-2 sm:px-8 lg:px-20 pt-2 lg:pt-8 pb-2 lg:pb-8 bg-[#08101f] text-white">
      {/* 🌌 Blue Ambient Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-b from-[#0e1a32] via-[#091224] to-[#070e1c]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 lg:w-237.5 h-125 bg-linear-to-tr from-cyan-500/25 via-blue-600/35 to-indigo-600/30 blur-[110px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-100 h-75 bg-blue-500/20 blur-[120px] rounded-full" />
      </div>

      <div className="hidden md:block absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-[#0e1a32]/80 via-[#091224]/80 to-[#070e1c]/90 z-10" />
        {showcaseItems.map((item, idx) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              activeTab === idx
                ? "opacity-30 scale-100 blur-0"
                : "opacity-0 scale-105 blur-[2px]"
            }`}
          >
            <video
              autoPlay
              loop
              playsInline
              muted
              src={item.src}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* 📱 2. মোবাইল ভিডিও ব্যানার (যার ওপর হেডিংটা ওভারলে হিসেবে থাকবে) */}
      <div
        className="block md:hidden w-full max-w-md mx-auto relative rounded-2xl overflow-hidden mb-3 border border-cyan-500/20 bg-blue-950/40 shadow-2xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* ভিডিও ফ্রেম */}
        <div className="relative aspect-video w-full">
          {showcaseItems.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                activeTab === idx
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
            >
              <video
                autoPlay
                loop
                playsInline
                muted
                src={item.src}
                className="h-full w-full object-cover bg-black/60 opacity-50"
              />
            </div>
          ))}

          {/* 🔥 ভিডিওর ওপর ওভারলে (Overlay) হিসেবে হেডিং */}
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-linear-to-t from-[#08101f]/90 via-[#08101f]/40 to-transparent text-center">
            <h1 className="text-xl sm:text-2xl tracking-tight leading-[1.1] uppercase font-bold text-white drop-shadow-lg">
              BUILD A DIGITAL BRAND <br />
              <span className="font-serif italic font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-blue-200 to-indigo-300">
                PEOPLE ACTUALLY TRUST.
              </span>
            </h1>
          </div>
        </div>

        {/* শুধু আইকনযুক্ত মোবাইল ট্যাব ডক */}
        <div className="w-full flex items-center justify-between gap-1 p-1.5 rounded-b-2xl bg-[#081326]/80 backdrop-blur-xl border-t border-cyan-500/20 shadow-lg">
          {showcaseItems.map((item, idx) => {
            const isActive = activeTab === idx;
            const TabIcon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className="relative flex-1 flex items-center justify-center py-2 px-3 rounded-xl transition-colors duration-200 outline-none cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileActiveTabPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-cyan-500/20 border border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  />
                )}
                <TabIcon
                  className={`relative z-10 w-4 h-4 shrink-0 ${isActive ? "text-cyan-300" : "text-slate-400"}`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Editorial Label */}
      <div className="relative z-10 flex items-center justify-between border-b border-cyan-500/20 pb-3 sm:pb-4 text-[11px] sm:text-xs font-mono text-cyan-200/70">
        <div className="flex items-center gap-2"></div>
        <span className="hidden sm:inline uppercase tracking-widest text-slate-400">
          Kolkata • Scalable Systems Worldwide • Est. 2025
        </span>
      </div>

      {/* Main Grid: বামে কনটেন্ট + ডানে (কার্ড + ট্যাব বোতাম) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-6 sm:py-8">
        {/* Left Column: Headlines & CTA */}
        <div className="lg:col-span-7 space-y-5">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.8rem] xl:text-[4.2rem] tracking-tight leading-[1.08] uppercase font-light hidden md:block">
            BUILD A DIGITAL BRAND <br />
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-blue-200 to-indigo-300">
              PEOPLE ACTUALLY TRUST.
            </span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base md:text-lg text-slate-300 font-light leading-relaxed">
            Stop losing potential customers to slow, outdated platforms. We
            build fast modern websites, mobile apps, engaging 3D games, and
            targeted marketing funnels designed to turn clicks into actual
            business revenue.
          </p>

          <div className="flex flex-row items-center gap-2 sm:gap-4 pt-3 w-full sm:w-auto">
            <Button
              href="/services#expertise"
              variant="primary"
              size="lg"
              className="flex-1 sm:flex-initial justify-center rounded-full shadow-[0_0_20px_rgba(6,182,212,0.35)] text-[11px] sm:text-sm md:text-base py-2.5 sm:py-3.5 px-3 sm:px-8 text-center font-medium whitespace-nowrap transition-all duration-300"
            >
              Grow Your Business
            </Button>
            <Button
              href="/portfolio"
              variant="secondary"
              size="lg"
              className="flex-1 sm:flex-initial justify-center rounded-full border border-cyan-500/30 hover:border-cyan-400/50 hover:bg-cyan-500/10 backdrop-blur-md text-cyan-100 text-[11px] sm:text-sm md:text-base py-2.5 sm:py-3.5 px-3 sm:px-8 text-center font-medium whitespace-nowrap transition-all duration-300"
            >
              Explore Solutions
            </Button>
          </div>
        </div>

        {/* Right Column: 1:1 Showcase Card + নিচে স্লিক কন্ট্রোল ডক */}
        <div
          className="lg:col-span-5 w-full max-w-md sm:max-w-lg mx-auto lg:max-w-105 flex-col items-center gap-3 hidden md:block"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Showcase Image Frame: পিওর আর্ট ফ্রেম (সব অপ্রয়োজনীয় লেখা বাদ) */}
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-cyan-500/20 bg-blue-950/40 backdrop-blur-xl p-2.5 sm:p-3 shadow-2xl group">
            <div className="relative w-full h-full rounded-xl overflow-hidden border border-cyan-500/20">
              {/* ইমেজের মসৃণ ট্রানজিশন */}
              {showcaseItems.map((item, idx) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out pointer-events-none ${
                    activeTab === idx
                      ? "opacity-100 scale-100 blur-0"
                      : "opacity-0 scale-105 blur-[2px]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority={idx === 0}
                    className="object-cover"
                  />
                </div>
              ))}

              {/* কার্ডের কোণায় শুধু ১টি হালকা স্লিক গ্লাস কাউন্টার (ঐচ্ছিক, দেখতে খুব মডার্ন লাগে) */}
              <div className="absolute top-3 right-3 z-10">
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#081326]/80 backdrop-blur-md border border-white/10 text-cyan-300">
                  0{activeTab + 1} / 04
                </span>
              </div>
            </div>
          </div>

          {/* 🎯 Framer Motion স্লাইডিং পিল ডক */}
          <div className="w-full flex items-center justify-between gap-1 sm:gap-2 p-1.5 rounded-2xl bg-[#081326]/80 backdrop-blur-xl border border-cyan-500/20 shadow-lg">
            {showcaseItems.map((item, idx) => {
              const isActive = activeTab === idx;
              const TabIcon = item.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className="relative flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 px-2 rounded-xl text-xs transition-colors duration-200 outline-none"
                >
                  {isActive && (
                    <motion.div
                      layoutId="desktopActiveTabPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-cyan-500/20 border border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                    />
                  )}

                  <TabIcon
                    className={`relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "scale-110 text-cyan-300"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  />

                  <span
                    className={`relative z-10 text-[11px] sm:text-xs tracking-tight truncate hidden xs:inline sm:inline transition-colors duration-200 ${
                      isActive
                        ? "font-semibold text-cyan-200"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {item.tag.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
