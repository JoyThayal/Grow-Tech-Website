"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PortfolioCardProps {
  title: string;
  leadBy: string;
  imageSrc: string;
  description: React.ReactNode;
  linkHref: string;
}

const portfolioData: PortfolioCardProps[] = [
  {
    title: "Web Development",
    leadBy: "JOY THAYAL",
    imageSrc: "/images/web-development.png",
    description: (
      <>
        Full-stack web applications and digital platforms built with{" "}
        <span className="text-cyan-400 font-semibold">technical precision</span>{" "}
        and modern scalability.
      </>
    ),
    linkHref: "/portfolio/web",
  },
  {
    title: "App Development",
    leadBy: "AMAN SHAW",
    imageSrc: "/images/app-development.png",
    description: (
      <>
        High-performance Android and cross-platform apps built for{" "}
        <span className="text-cyan-400 font-semibold">seamless</span> mobile
        user experiences.
      </>
    ),
    linkHref: "/portfolio/app",
  },
  {
    title: "Game Development",
    leadBy: "BIJOY THAYAL",
    imageSrc: "/images/game-development.png",
    description: (
      <>
        Interactive gameplay mechanics and{" "}
        <span className="text-cyan-400 font-semibold">immersive</span> 3D worlds
        built for players.
      </>
    ),
    linkHref: "/portfolio/game",
  },
  {
    title: "Digital Marketing",
    leadBy: "GROW TECH",
    imageSrc: "/images/digital-marketing.png",
    description: (
      <>
        Targeted ad campaigns, engaging reels, and brand creatives built for{" "}
        <span className="text-cyan-400 font-semibold">real customer</span>{" "}
        growth.
      </>
    ),
    linkHref: "/portfolio/marketing", // 👈 /portfolio/game বদলে marketing করা হলো
  },
];

export default function PortfolioShowcaseSection(): React.ReactNode {
  return (
    <section className="w-full text-white px-4 py-16 sm:px-6 flex flex-col items-center justify-center overflow-hidden">
      {/* 🌟 Header Area */}
      <div className="text-center flex flex-col items-center mb-14">
        <span className="golden-tag">OUR WORK SHOWCASE</span>

        <h2 className="cabinet text-4xl font-bold tracking-tight leading-tight">
          <span className="gradient-text">Featured Portfolio</span>
        </h2>

        {/* Small Golden Divider Line */}
        <div className="w-12 h-0.5 bg-[#c9a86a] mt-6 rounded-full" />
      </div>

      {/* 🚀 4 Portfolio Cards (পুরো কার্ড ক্লিকেবল ও স্মুথ হোভার ইফেক্টসহ) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {portfolioData.map((item, index) => (
          <Link
            key={index}
            href={item.linkHref}
            className="rounded-3xl bg-[#ffffff08] border border-[#ffffff14] p-6 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-500/40 hover:bg-[#ffffff0c] hover:shadow-[0_12px_35px_rgba(0,229,255,0.14)] active:scale-[0.98] group cursor-pointer"
          >
            {/* Card Image Container */}
            <div className="relative w-full h-52 rounded-2xl overflow-hidden mb-6 bg-slate-900">
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Title & Lead Tag */}
            <h3 className="cabinet text-2xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
              {item.title}
            </h3>

            <p className="garet text-[#c9a86a] text-xs font-bold tracking-widest uppercase mb-4">
              LED BY: {item.leadBy}
            </p>

            {/* Description */}
            <p className="garet text-slate-400 text-sm leading-relaxed mb-8 grow">
              {item.description}
            </p>

            {/* Interactive Action Pill (পুরো কার্ডে হোভার করলেই অ্যানিমেট হবে) */}
            <div className="w-full py-3 px-5 rounded-xl bg-white/6 border border-white/10 group-hover:bg-cyan-400 group-hover:border-cyan-400 text-white group-hover:text-slate-950 font-bold text-xs tracking-wide flex items-center justify-center gap-2 transition-all duration-300">
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
