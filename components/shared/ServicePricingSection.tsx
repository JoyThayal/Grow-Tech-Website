"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  RotateCcw,
  Headphones,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  category: string;
  tagline: string;
  price: string;
  deliveryTime: string;
  revisions: string;
  freeSupport: string;
  renewalOrScreens?: string;
  features: string[];
  ctaText: string;
}

interface ServicePricingSectionProps {
  serviceKey: string; // যেমন: "web", "app", "game", "marketing"
  titleGradient: string;
  subtitle: string;
  taglineBadge: string;
  glowColorClass: string;
  primaryColorClass: string;
  badgeBgClass: string;
  plans: PricingPlan[];
  filterTabs: { label: string; val: string }[];
}

export default function ServicePricingSection({
  serviceKey,
  titleGradient,
  subtitle,
  taglineBadge,
  glowColorClass,
  primaryColorClass,
  plans,
  filterTabs,
}: ServicePricingSectionProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");

  const filteredPlans =
    filter === "all" ? plans : plans.filter((p) => p.category === filter);

  const handleBookingRedirect = async (packageName: string) => {
    const targetUrl = `/booking?service=${serviceKey}&package=${encodeURIComponent(packageName)}`;
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      router.push(`/auth?next=${encodeURIComponent(targetUrl)}`);
    } else {
      router.push(targetUrl);
    }
  };

  return (
    <div className="w-full py-12 lg:py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div
        className={`pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 -z-10 h-96 w-full max-w-5xl rounded-full ${glowColorClass} blur-[150px]`}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <span className="golden-tag inline-block">{taglineBadge}</span>

          <h2 className="cabinet text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="gradient-text">{titleGradient}</span>
          </h2>

          <p className="garet text-slate-400 text-sm sm:text-base leading-relaxed pt-2">
            {subtitle}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {filterTabs.map((tab) => (
              <button
                key={tab.val}
                type="button"
                onClick={() => setFilter(tab.val)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  filter === tab.val
                    ? `${primaryColorClass} text-slate-950 font-bold shadow-lg`
                    : "border border-[#1c2d66] bg-[#0c1533]/80 text-slate-400 hover:text-white hover:border-cyan-500/30"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 items-stretch">
          {filteredPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 ${
                plan.popular
                  ? "border-2 border-cyan-400 bg-[#0e1838]/90 shadow-[0_0_35px_rgba(0,229,255,0.15)] ring-1 ring-cyan-400/30"
                  : "border border-[#1c2d66] bg-[#0c1533]/70 hover:border-cyan-500/40 hover:bg-[#0e1838]"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-md bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950">
                  <Sparkles className="w-3 h-3" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div>
                <h3 className="cabinet text-xl sm:text-2xl font-bold text-slate-100 mb-3">
                  {plan.name}
                </h3>

                {/* Badges Bar */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-cyan-300 font-mono">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    {plan.deliveryTime}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-slate-300 font-mono">
                    <RotateCcw className="w-3.5 h-3.5 text-[#C9A86A]" />
                    {plan.revisions}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-emerald-300 font-mono">
                    <Headphones className="w-3.5 h-3.5 text-emerald-400" />
                    {plan.freeSupport}
                  </span>
                </div>

                <p className="garet text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {plan.tagline}
                </p>

                {/* Price Box */}
                <div className="p-4 rounded-2xl border border-[#1c2d66]/60 bg-[#121f48]/40 mb-6 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="cabinet text-2xl sm:text-3xl font-extrabold text-cyan-400">
                      {plan.price}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      40% Advance • 60% on Delivery
                    </p>
                  </div>
                  {plan.renewalOrScreens && (
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-[#C9A86A] block">
                        Detail / Terms
                      </span>
                      <span className="text-xs text-slate-300 font-medium">
                        {plan.renewalOrScreens}
                      </span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="mb-6">
                  <p className="text-[11px] uppercase tracking-wider font-mono text-[#C9A86A] font-semibold mb-3">
                    Package Features & Deliverables:
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {plan.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-5 border-t border-[#1c2d66]/60 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Verified Secure Delivery</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookingRedirect(plan.name)}
                  className="w-full sm:w-auto text-xs font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:bg-cyan-300 cursor-pointer transition-all active:scale-95"
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
