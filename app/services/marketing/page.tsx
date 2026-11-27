"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Megaphone,
  Video,
  BarChart3,
  Calendar,
  Layers,
  HelpCircle,
  PlusCircle,
  FileText,
  Clapperboard,
  Film,
  Camera,
  Image as ImageIcon,
  Sliders,
  Globe,
  Smartphone,
  Gamepad2,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import UniverseFilterBar, {
  FilterTabItem,
  FilterOptionItem,
} from "@/components/ui/UniverseFilterBar"; // তোমার পাথ অনুযায়ী সেট করে নিও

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

// ২. মার্কেটিং পেজের সাব-ফিল্টার অপশনগুলো (কার্ডের আসল দামের সাথে মিলিয়ে ঠিক করা হয়েছে)
const marketingFilterOptions: FilterOptionItem[] = [
  {
    id: "all",
    label: "All Packages",
    desc: "View all social media & ad plans",
  },
  {
    id: "starter",
    label: "Starter (₹3,999)",
    desc: "Build a clean social media presence",
  },
  {
    id: "growth",
    label: "Growth + Reels (₹6,299)",
    desc: "Regular posts & engaging short videos",
  },
  {
    id: "promotion",
    label: "Promotion + Ads (₹13,499)",
    desc: "Combine content with targeted local ads",
  },
];

interface MarketingPackage {
  id: string;
  name: string;
  category: "all" | "starter" | "growth" | "promotion";
  badge?: string;
  popular?: boolean;
  tagline: string;
  marketPrice: string;
  discount: string;
  price: string;
  billingCycle: string;
  platforms: string;
  postsCount: string;
  reelsCount: string;
  adsCampaigns: string;
  features: string[];
  suitableFor: string[];
  benefit: string;
  ctaText: string;
}

const marketingPackages: MarketingPackage[] = [
  {
    id: "social-starter",
    name: "Social Starter",
    category: "starter",
    tagline:
      "Start building a clean and active social media presence for your shop or brand.",
    marketPrice: "₹4,999",
    discount: "20% OFF",
    price: "₹3,999",
    billingCycle: "/ month",
    platforms: "2 Platforms",
    postsCount: "30 Posts / mo",
    reelsCount: "Graphic & Video posts",
    adsCampaigns: "4 Paid Ads",
    features: [
      "Profile setup & bio optimization",
      "30 custom designed Promotional posts",
      "26 Clean graphic designs with your logo",
      "4 Promotional videos with your logo",
      "Simple & catchy caption writing",
      "Hashtag research to reach more people",
      "Scheduled posting at the right time",
      "Simple weekly progress summary",
    ],
    suitableFor: [
      "Local Shops & Retail Stores",
      "Cafes & Fast Food Corners",
      "Computer & Mobile Repair Shops",
      "Individual Professionals & Freelancers",
    ],
    benefit:
      "Keeps your business page active and clean without taking any of your daily time.",
    ctaText: "Get Starter Plan",
  },
  {
    id: "social-growth",
    name: "Social Growth",
    category: "growth",
    badge: "MOST POPULAR",
    popular: true,
    tagline:
      "Regular posts and engaging short videos (Reels) to keep customers interested in your business.",
    marketPrice: "₹8,999",
    discount: "30% OFF",
    price: "₹6,299",
    billingCycle: "/ month",
    platforms: "3 Platforms",
    postsCount: "40 Posts / mo",
    reelsCount: "Graphic & Video posts",
    adsCampaigns: "10 Paid Ads",
    features: [
      "Profile setup & bio optimization",
      "40 creative Promotional posts",
      "30 graphic designs with your logo",
      "10 short videos with your logo",
      "Monthly content plan & calendar",
      "Clear captions & call-to-actions",
      "Basic customer message monitoring",
      "Weekly performance report",
    ],
    suitableFor: [
      "Restaurants & Food Joints",
      "Clothing Stores & Salons",
      "Gyms & Fitness Centers",
      "Coaching Classes & Tutors",
    ],
    benefit:
      "Shows your daily offers and products to customers using both photos and viral short videos.",
    ctaText: "Get Social Growth",
  },
  {
    id: "digital-promotion",
    name: "Digital Promotion",
    category: "promotion",
    badge: "BEST FOR SALES",
    popular: false,
    tagline:
      "Combine regular posts and Reels with targeted ads to get direct customer calls and inquiries.",
    marketPrice: "₹17,999",
    discount: "25% OFF",
    price: "₹13,499",
    billingCycle: "/ month",
    platforms: "4 Platforms",
    postsCount: "50 Posts / mo",
    reelsCount: "Graphic & Video posts",
    adsCampaigns: "2 Targeted Campaigns",
    features: [
      "Profile setup & bio optimization",
      "35 Promotional poster designs",
      "15 short videos for your products",
      "Special festival & offer design support",
      "Setup & run 2 targeted local ad campaigns",
      "Target customers near your city or area",
      "Daily ad monitoring & budget adjustments",
      "Detailed weekly report on leads & views",
    ],
    suitableFor: [
      "New Menu & Special Dish Launches",
      "Seasonal Sales & Discount Offers",
      "Gym Memberships & Fitness Drives",
      "School & Institute Admission Drives",
    ],
    benefit:
      "Directly shows your offers to thousands of local customers on Facebook and Instagram.",
    ctaText: "Start Getting Leads",
  },
];

const additionalServices = [
  {
    name: "Single Promotional Poster",
    price: "₹75",
    note: "Single social media banner or flyer",
    icon: ImageIcon,
  },
  {
    name: "Short Promotional Reel",
    price: "₹150",
    note: "Up to 30–60s video with music & captions",
    icon: Film,
  },
  {
    name: "Promotional Video Editing",
    price: "₹300",
    note: "Raw footage cut, transitions & branding",
    icon: Clapperboard,
  },
  {
    name: "Business Introduction Video",
    price: "₹300",
    note: "Full brand showcase or founder story",
    icon: Camera,
  },
  {
    name: "Additional Social Post",
    price: "₹75",
    note: "Extra post with custom caption & tags",
    icon: FileText,
  },
  {
    name: "Extra Ad Campaign Setup",
    price: "₹500",
    note: "Dedicated audience setup & split test",
    icon: Sliders,
  },
  {
    name: "Additional Ad Publishing",
    price: "₹300",
    note: "Publishing and managing extra ad sets",
    icon: Sliders,
  },
];

export default function DigitalMarketingServicesPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("marketing");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === "web") router.push("/services/web");
    if (tabId === "app") router.push("/services/app");
    if (tabId === "game") router.push("/services/game");
    if (tabId === "marketing") router.push("/services/marketing");
  };

  const filteredPackages =
    selectedFilter === "all"
      ? marketingPackages
      : marketingPackages.filter((p) => p.category === selectedFilter);

  const handleBooking = async (packageName: string) => {
    const targetUrl = `/booking?service=marketing&package=${encodeURIComponent(packageName)}`;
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
      {/* 🎛️ প্রিমিয়াম ইউনিভার্স ফিল্টার বার */}
      <div className="max-w-4xl mx-auto mb-12">
        <UniverseFilterBar
          tabs={serviceTabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          options={marketingFilterOptions}
          selectedOption={selectedFilter}
          onOptionChange={setSelectedFilter}
          filterLabel="Marketing Plan"
          layoutId="serviceMainActiveTabPill"
        />
      </div>

      {/* 🌌 Background Warm Golden Glows */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 -z-10 h-96 w-full max-w-5xl rounded-full bg-amber-500/10 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-20 right-10 -z-10 h-96 w-96 rounded-full bg-amber-600/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        {/* 🌟 Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <span className="golden-tag inline-block">
            GROW TECH • DIGITAL MARKETING
          </span>

          <h1 className="cabinet text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="gradient-text">Grow Your Local Business.</span>
            <br />
            <span className="text-slate-100 gradient-text">
              Reach More Customers.
            </span>
          </h1>

          <p className="garet text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed pt-2">
            Simple monthly packages to handle your social media accounts. We
            create eye-catching posters, short video Reels, and run local ads so
            you can focus on your business.
          </p>
        </div>

        {/* 🚀 ৩টি মূল মাসিক প্যাকেজ গ্রিড */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 ${
                pkg.popular
                  ? "border-2 border-amber-400/80 bg-[#0e1838]/95 shadow-[0_0_35px_rgba(245,158,11,0.18)] ring-1 ring-amber-400/30"
                  : "border border-[#1c2d66] bg-[#0c1533]/70 hover:border-amber-400/50 hover:bg-[#0e1838]"
              }`}
            >
              {pkg.badge && (
                <div
                  className={`absolute -top-3 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-md ${
                    pkg.popular
                      ? "bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                      : "border border-amber-400/40 bg-[#0A1128] text-amber-300"
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{pkg.badge}</span>
                </div>
              )}

              <div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="p-3 rounded-2xl bg-[#121f48] border border-[#243982] text-amber-400 shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="cabinet text-lg sm:text-xl font-bold text-white">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                {/* Highlights Pill */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-amber-300 font-mono">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    {pkg.platforms}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-slate-300 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A86A]" />
                    {pkg.postsCount}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-cyan-300 font-mono">
                    <Video className="w-3.5 h-3.5 text-cyan-400" />
                    {pkg.reelsCount}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#121f48] border border-[#1c2d66] text-[11px] text-emerald-300 font-mono">
                    <Megaphone className="w-3.5 h-3.5 text-emerald-400" />
                    {pkg.adsCampaigns}
                  </span>
                </div>

                <p className="garet text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {pkg.tagline}
                </p>

                <div className="p-4 rounded-2xl border border-[#1c2d66]/60 bg-[#121f48]/40 mb-6">
                  {/* 🏷️ ওপরে আসল দাম কাটা অবস্থায় এবং ডিসকাউন্ট ব্যাজ */}
                  {pkg.marketPrice && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs sm:text-sm text-slate-400 line-through font-mono">
                        {pkg.marketPrice}
                      </span>
                      {pkg.discount && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {pkg.discount}
                        </span>
                      )}
                    </div>
                  )}

                  {/* 💰 বর্তমান অফার প্রাইস */}
                  <div className="flex items-baseline gap-1.5">
                    <span className="cabinet text-2xl sm:text-3xl font-extrabold text-amber-300">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {pkg.billingCycle}
                    </span>
                  </div>
                </div>

                {/* Monthly Deliverables */}
                <div className="space-y-2.5 mb-6">
                  <p className="text-[11px] uppercase tracking-wider font-mono text-[#C9A86A] font-semibold mb-2">
                    What you get every month:
                  </p>
                  {pkg.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Suitable For */}
                <div className="p-3.5 rounded-xl bg-[#0a1128]/70 border border-[#1c2d66]/50 space-y-2 mb-6">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">
                    Perfect for:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {pkg.suitableFor.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-[#121f48] text-[10px] text-slate-300 border border-[#1c2d66]/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-400 pt-1 leading-snug">
                    <strong className="text-amber-400 font-medium">
                      Why it helps:{" "}
                    </strong>
                    {pkg.benefit}
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4 border-t border-[#1c2d66]/60 mt-auto space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Monthly support & review included</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleBooking(pkg.name)}
                  className={`w-full text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-sm ${
                    pkg.popular
                      ? "bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.35)]"
                      : "bg-[#121f48] hover:bg-amber-500 hover:text-slate-950 text-slate-200 border border-[#1c2d66] hover:border-amber-400"
                  }`}
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 🛠️ অতিরিক্ত ক্রিয়েটিভ সার্ভিসসমূহ (Individual Add-ons) */}
        <div className="mt-16 rounded-3xl border border-[#1c2d66] bg-[#0c1533]/80 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1c2d66] pb-4 mb-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-1.5">
                <PlusCircle className="w-3.5 h-3.5" /> ON-DEMAND CREATIVE
                SERVICES
              </span>
              <h3 className="cabinet text-xl font-bold text-white mt-0.5">
                Need Individual Designs or Extra Videos?
              </h3>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Order separate creatives without full monthly plans
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalServices.map((addon, index) => {
              const AddonIcon = addon.icon;
              return (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-[#0a1128] border border-[#1c2d66]/80 flex flex-col justify-between hover:border-amber-400/40 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-[#121f48] border border-[#1c2d66] text-amber-400 shrink-0">
                      <AddonIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        {addon.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {addon.note}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#1c2d66]/50 flex items-center justify-between">
                    <div className="text-[11px] text-slate-400">
                      Starting at:{" "}
                      <span className="cabinet text-sm font-extrabold text-amber-400">
                        {addon.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBooking(addon.name)}
                      className="text-[10px] font-bold text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-[#121f48] border border-[#1c2d66] hover:border-amber-400 transition-colors"
                    >
                      Book Add-on
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-500 font-mono mt-4 text-center">
            *Actual price depends on video duration, design complexity, and
            footage provided by the client.
          </p>
        </div>

        {/* 📢 কাস্টম এন্টারপ্রাইজ প্ল্যান (Package 04) */}
        <div className="mt-14 rounded-3xl border border-amber-500/30 bg-linear-to-r from-amber-950/20 via-[#0c1533]/70 to-[#0c1533]/80 p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                PACKAGE 04 • CUSTOM PLAN
              </span>
              <h3 className="cabinet text-xl sm:text-2xl font-bold text-white">
                Need a Custom Marketing Plan?
              </h3>
              <p className="garet text-xs sm:text-sm text-slate-300 leading-relaxed">
                If you have multiple branches, need more video Reels, or want to
                run bigger ad campaigns, we can create a custom monthly plan
                designed specifically for your business goals.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                {[
                  "Multiple Social Pages",
                  "Extra Reels & Video Shoots",
                  "Direct Lead Generation",
                  "Festival & Event Campaigns",
                  "Brand Collaboration",
                  "Weekly Performance Calls",
                ].map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-300"
                  >
                    <BarChart3 className="w-3 h-3 text-amber-400 shrink-0" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-2 w-full lg:w-auto">
              <a
                href="https://wa.me/+918902709631?text=Hi%20Grow%20Tech,%20I%20want%20to%20discuss%20a%20Custom%20Digital%20Marketing%20plan%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-all shadow-[0_0_20px_rgba(245,158,11,0.35)] flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Talk with Us on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <p className="text-[10px] text-slate-500 font-mono text-center">
                Custom pricing based on your work volume
              </p>
            </div>
          </div>
        </div>

        {/* ℹ️ বিজ্ঞাপন খরচের সম্পূর্ণ স্বচ্ছ হিসাব (Ad Spend Transparency Box) */}
        <div className="mt-8 rounded-2xl border border-amber-500/30 bg-[#0c1533]/80 p-5 sm:p-6 backdrop-blur-xl">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white">
                How Paid Advertising Budget Works (100% Transparency):
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Grow Tech charges only for campaign strategy, graphic design,
                video editing, audience targeting, and daily ad optimization.
                The actual advertising budget is paid directly to Meta
                (Facebook/Instagram) using your own payment method.
              </p>

              {/* লাইভ উদাহরণ বক্স (প্যাকেজ কার্ডের ₹13,499 দামের সাথে মিলিয়ে আপডেট করা হয়েছে) */}
              <div className="p-3.5 rounded-xl bg-[#0a1128] border border-[#1c2d66] text-xs font-mono space-y-1.5 max-w-md">
                <p className="text-[11px] text-amber-300 font-bold uppercase tracking-wider">
                  Example for &ldquo;Digital Promotion&rdquo; Package:
                </p>
                <div className="flex justify-between text-slate-300 pt-1">
                  <span>Grow Tech Service Charge:</span>
                  <span className="text-white font-bold">₹13,499</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Meta Ad Budget (Direct to Meta):</span>
                  <span className="text-white font-bold">₹3,000</span>
                </div>
                <div className="border-t border-[#1c2d66] pt-1.5 flex justify-between text-amber-400 font-bold">
                  <span>Total Estimated Monthly Spend:</span>
                  <span>₹16,499</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400">
                💡 <strong className="text-slate-300">Tip:</strong> We recommend
                that clients run ads from their own Meta ad accounts so they
                retain 100% ownership of customer data, analytics, and billing
                receipts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
