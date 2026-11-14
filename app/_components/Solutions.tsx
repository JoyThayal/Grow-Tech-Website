"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: "01",
    name: "Website Development",
    summary: "Fast • High Converting • Modern",
    desc: "Speed and design that hook visitors instantly and turn them into paying customers before they leave for a competitor.",
    href: "/services/web",
    image: "/images/solutions-web.png",
  },
  {
    id: "02",
    name: "Mobile Application Development",
    summary: "Smooth • Intuitive • Retaining",
    desc: "Clean, responsive mobile apps that give your customers an effortless experience and keep them coming back every day.",
    href: "/services/app",
    image: "/images/solutions-app.png",
  },
  {
    id: "03",
    name: "Game Development",
    summary: "3D • Interactive • Engaging",
    desc: "Immersive games and interactive 3D experiences built to grab massive attention, entertain, and build dedicated communities.",
    href: "/services/game",
    image: "/images/solutions-game.png",
  },
  {
    id: "04",
    name: "Digital Marketing",
    summary: "Targeted Ads • Funnels • ROI",
    desc: "Data-driven marketing and conversion funnels designed to bring consistent qualified leads and scale your revenue predictably.",
    href: "/services/marketing",
    image: "/images/solutions-marketing.png",
  },
];

export default function StickyScrollSolutions() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) setActiveStep(index);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0.1,
      },
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full py-16 sm:py-24 lg:py-36 px-4 sm:px-8 lg:px-20 bg-[#070e1c] text-white border-t border-cyan-500/15">
      {/* Editorial Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-10 sm:pb-16 border-b border-white/10 max-w-7xl mx-auto">
        <div className="space-y-2 sm:space-y-3">
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-cyan-300">
            Disciplines / 2026
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-6xl font-light tracking-tight uppercase leading-tight">
            What We{" "}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-blue-200 to-indigo-300">
              Deliver
            </span>
          </h2>
        </div>
        <p className="max-w-xs text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
          Four dedicated engineering verticals focused on direct business
          scalability.
        </p>
      </div>

      {/* Main Sticky Grid */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-8 sm:pt-16 items-start">
        {/* Left Column: স্ক্রোলযোগ্য টেক্সট ব্লক */}
        <div className="lg:col-span-7 flex flex-col space-y-20 sm:space-y-32 lg:space-y-56">
          {services.map((item, idx) => {
            const isActive = activeStep === idx;
            const isFirst = idx === 0;
            const isLast = idx === services.length - 1;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                data-index={idx}
                className={`transition-all duration-500 ${
                  isFirst ? "pt-0 lg:pt-[12vh]" : ""
                } ${isLast ? "pb-6 lg:pb-72.5" : ""} ${
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "opacity-35 lg:opacity-25 translate-y-2 lg:translate-y-3"
                }`}
              >
                {/* Micro Meta */}
                <div className="flex items-center gap-2 sm:gap-3 text-cyan-400 font-mono text-[11px] sm:text-xs mb-2 sm:mb-3">
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400 truncate">
                    {item.summary}
                  </span>
                </div>

                {/* Service Name */}
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-white uppercase mb-3 sm:mb-4">
                  {item.name}
                </h3>

                {/* Compact Description */}
                <p className="text-xs sm:text-sm lg:text-base text-slate-300 font-light leading-relaxed max-w-lg mb-5 sm:mb-6">
                  {item.desc}
                </p>

                {/* Minimalist Link */}
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-widest uppercase text-cyan-300 hover:text-white transition-colors"
                >
                  <span>See How It Works</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                {/* Mobile & Tablet Preview Image */}
                <div className="block lg:hidden mt-6 aspect-16/10 sm:aspect-video w-full rounded-2xl overflow-hidden border border-cyan-500/20 relative shadow-lg">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#070e1c] via-transparent to-transparent opacity-80" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: 1:1 স্টিকি ইমেজ শোকেস (Desktop Only) */}
        <div className="hidden lg:block lg:col-span-5 sticky top-32 self-start">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden border border-cyan-500/20 bg-blue-950/20 backdrop-blur-xl p-3 shadow-2xl">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              {/* Seamless Image Fade */}
              {services.map((item, idx) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    activeStep === idx
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="40vw"
                    priority={idx === 0}
                    className="object-cover"
                  />
                </div>
              ))}

              {/* কাউন্টার ব্যাজ */}
              <div className="absolute bottom-5 right-5 z-10">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-cyan-300">
                  0{activeStep + 1} / 04
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
