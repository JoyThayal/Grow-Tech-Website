"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Globe,
  Smartphone,
  Gamepad2,
  TrendingUp,
  Check,
  Layers,
  Database,
  RefreshCw,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  RotateCcw,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import UniverseFilterBar, {
  FilterTabItem,
  FilterOptionItem,
} from "@/components/ui/UniverseFilterBar"; // তোমার পাথ অনুযায়ী সেট করে নিও

// ১. ওপরের মেইন সার্ভিস ট্যাবগুলোর লিস্ট
const serviceTabs: FilterTabItem[] = [
  { id: "web", label: "Web", fullLabel: "Web Development", icon: Globe },
  { id: "app", label: "Apps", fullLabel: "App Development", icon: Smartphone },
  { id: "game", label: "Games", fullLabel: "Game Development", icon: Gamepad2 },
  {
    id: "marketing",
    label: "Marketing",
    fullLabel: "Digital Marketing",
    icon: TrendingUp,
  },
];

// ২. এই পেজের সাব-ফিল্টার অপশনগুলো (যেমন: All, Starter, Growth ইত্যাদি)
const webFilterOptions: FilterOptionItem[] = [
  {
    id: "all",
    label: "All Packages",
    desc: "View all available web development plans",
  },
  {
    id: "starter",
    label: "1-Page Websites",
    desc: "Clean single-page sites for quick business launch",
  },
  {
    id: "growth",
    label: "Full Websites",
    desc: "Multi-page robust platforms to scale your brand",
  },
  {
    id: "enterprise",
    label: "Custom Portals",
    desc: "Advanced web apps with secure user logins & database",
  },
];

interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  category: "starter" | "growth" | "enterprise";
  tagline: string;
  marketPrice: string;
  discount: string;
  price: string;
  deliveryDays: string;
  revisions: string;
  freeSupport: string;
  renewal: string;
  icon: typeof Globe;
  features: string[];
  ctaText: string;
}

const plans: PricingPlan[] = [
  {
    id: "single-page",
    name: "Basic Business Website",
    category: "starter",
    tagline:
      "A clean, modern single-page website to launch your business online and get direct WhatsApp leads.",
    marketPrice: "₹4,999",
    discount: "20% OFF",
    price: "₹3,999",
    deliveryDays: "3–5 Days Delivery",
    revisions: "2 Free Revisions",
    freeSupport: "7 Days Free Support",
    renewal: "Based on domain & hosting current budget",
    icon: Globe,
    features: [
      "Custom 1-Page Design for Your Business",
      "100% Mobile & Tablet Responsive",
      "Direct One-Tap WhatsApp Button",
      "Google Maps Location Setup",
      "Domain charge client payble",
    ],
    ctaText: "Get 1-Page Website",
  },
  {
    id: "multi-page",
    name: "Complete Multi-Page Website",
    badge: "MOST POPULAR",
    popular: true,
    category: "growth",
    tagline:
      "A full 4–5 page website to showcase your brand, rank higher on Google, and win customer trust.",
    marketPrice: "₹9,999",
    discount: "20% OFF",
    price: "₹7,999",
    deliveryDays: "15-20 Days Delivery",
    revisions: "3 Free Revisions",
    freeSupport: "30 Days Free Support",
    renewal: "Based on domain & hosting current budget",
    icon: Layers,
    features: [
      "Full 4 to 5 Pages (e.g. Home, About, Services, Gallery, Contact)",
      "Built with Next.js for Instant Speed",
      "Local Google SEO (Findable in Your City)",
      "Direct Email Contact & Inquiry Forms",
      "Whatsapp & Google map Integration",
      "Social media link attachments",
      "Product / service booking form creation",
    ],
    ctaText: "Get Complete Website",
  },
  {
    id: "dynamic-portal",
    name: "Custom Web App & Portal",
    badge: "ADVANCED TECH",
    category: "enterprise",
    tagline:
      "For businesses that need customer logins, private data management, or an online dashboard.",
    marketPrice: "₹29,999",
    discount: "20% OFF",
    price: "₹23,999",
    deliveryDays: "30-40 Days Delivery",
    revisions: "Unlimited during Dev",
    freeSupport: "60 Days Full Support",
    renewal: "Custom Annual Cloud Maintenance",
    icon: Database,
    features: [
      "Custom Built Web Application",
      "Customer Login & Sign Up (Google/Email)",
      "Secure Cloud Database Storage",
      "Private Admin Control Dashboard",
      "Unlimited pages",
      "social media attachments",
      "Custom features as per client requirements",
    ],
    ctaText: "Build Custom Portal",
  },
  {
    id: "redesign-upgrade",
    name: "Old Website Redesign & Speed Up",
    category: "growth",
    tagline:
      "Give your slow or outdated website a modern, fast, and mobile-friendly new look.",
    marketPrice: "₹8,999",
    discount: "20% OFF",
    price: "₹7,199",
    deliveryDays: "4–6 Days Delivery",
    revisions: "2 Free Revisions",
    freeSupport: "10 Days Post-Launch Support",
    renewal: "Retains your existing domain authority",
    icon: RefreshCw,
    features: [
      "100% Fresh & Modern New Design",
      "Smooth on All Phones & Tablets",
      "Speed Boost with Next.js Technology",
      "Safe Transfer — Zero Data or Content Lost",
    ],
    ctaText: "Redesign My Website",
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("web");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // ট্যাব পরিবর্তনের সময় অন্য সার্ভিস পেজে রিডাইরেক্ট করার লজিক
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === "web") router.push("/services/web");
    if (tabId === "app") router.push("/services/app");
    if (tabId === "game") router.push("/services/game");
    if (tabId === "marketing") router.push("/services/marketing");
  };

  const filteredPlans =
    selectedFilter === "all"
      ? plans
      : plans.filter((p) => p.category === selectedFilter);

  const handleBookingRedirect = async (packageName: string) => {
    const targetUrl = `/booking?service=web&package=${encodeURIComponent(packageName)}`;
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
    <main className="min-h-screen bg-[#0a1128] text-white py-12 lg:py-20 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
      {/* 🌌 Background Glows */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 -z-10 h-96 w-full max-w-5xl rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        {/* 🎛️ তোমার তৈরি করা প্রিমিয়াম ইউনিভার্স ফিল্টার বার */}
        <div className="max-w-4xl mx-auto">
          <UniverseFilterBar
            tabs={serviceTabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            options={webFilterOptions}
            selectedOption={selectedFilter}
            onOptionChange={setSelectedFilter}
            filterLabel="Package Type"
            layoutId="serviceMainActiveTabPill"
          />
        </div>

        {/* 🌟 Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 mt-8">
          <span className="golden-tag inline-block">
            CLEAR & TRANSPARENT PRICING
          </span>
          <h1 className="cabinet text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="gradient-text">Web Development Packages Built for Growth.</span>
          </h1>
          <p className="garet text-slate-400 text-sm sm:text-base">
            Choose a tailored package engineered with modern technology to scale
            your digital presence.
          </p>
        </div>

        {/* 🚀 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {filteredPlans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 ${
                  plan.popular
                    ? "border-2 border-cyan-400 bg-[#0e1838]/90 shadow-[0_0_35px_rgba(0,229,255,0.15)]"
                    : "border border-[#1c2d66] bg-[#0c1533]/70 hover:border-cyan-500/40"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-md bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950">
                    <Sparkles className="w-3 h-3" />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="p-3 rounded-2xl bg-[#121f48] border border-[#243982] text-cyan-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="cabinet text-xl sm:text-2xl font-bold text-slate-100">
                      {plan.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-cyan-300 font-mono">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />{" "}
                      {plan.deliveryDays}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-slate-300 font-mono">
                      <RotateCcw className="w-3.5 h-3.5 text-[#C9A86A]" />{" "}
                      {plan.revisions}
                    </span>
                  </div>

                  <p className="garet text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                    {plan.tagline}
                  </p>

                  <div className="p-4 rounded-2xl border border-[#1c2d66]/60 bg-[#121f48]/40 mb-6">
                    {/* 🏷️ ওপরে আসল দাম কাটা অবস্থায় এবং ডিসকাউন্ট ব্যাজ */}
                    {plan.marketPrice && (
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs sm:text-sm text-slate-400 line-through font-mono">
                          {plan.marketPrice}
                        </span>
                        {plan.discount && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            {plan.discount}
                          </span>
                        )}
                      </div>
                    )}

                    {/* 💰 বর্তমান অফার প্রাইস */}
                    <div className="flex items-baseline gap-1.5">
                      <span className="cabinet text-2xl sm:text-3xl font-extrabold text-cyan-400">
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      40% Advance • 60% on Delivery
                    </p>
                  </div>

                  <div className="mb-6">
                    <p className="text-[11px] uppercase tracking-wider font-mono text-[#C9A86A] font-semibold mb-3">
                      Features:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {plan.features.map((feat, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#1c2d66]/60 flex items-center justify-between mt-auto">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />{" "}
                    {plan.freeSupport}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleBookingRedirect(plan.name)}
                    className="text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-all cursor-pointer"
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
