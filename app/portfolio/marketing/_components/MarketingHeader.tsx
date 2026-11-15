import React from "react";
import { Megaphone } from "lucide-react";

export default function MarketingHeader() {
  return (
    <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-4">
        <Megaphone className="w-3.5 h-3.5" />
        <span>Digital Growth & Ad Creatives</span>
      </div>

      <h1 className="cabinet text-3xl sm:text-5xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
        <span className="gradient-text">Digital Marketing</span>
      </h1>

      <p className="garet text-slate-300 text-sm sm:text-base leading-relaxed">
        Explore our high-converting video ads, viral short-form edits, and
        data-driven marketing campaigns engineered to scale brands.
      </p>
    </div>
  );
}
