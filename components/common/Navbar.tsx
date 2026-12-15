"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, User as UserIcon, Headphones, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Button from "../ui/Button";
import { supabase } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const NAV_LINKS = [
  { href: "/", label: "Home", exact: true },
  { href: "/about", label: "About", exact: true },
  { href: "/services", label: "Services", exact: false },
  { href: "/portfolio", label: "Portfolio", exact: false },
];

// ❄️ হেডারের ঝরে পড়া তুষারকণা ডেটা
const SNOWFLAKES = [
  { id: 1, left: "6%", size: 3, duration: 5.2, delay: 0.2, drift: 8 },
  { id: 2, left: "14%", size: 4.5, duration: 6.8, delay: 1.4, drift: -10 },
  { id: 3, left: "23%", size: 2.5, duration: 4.9, delay: 2.1, drift: 6 },
  { id: 4, left: "32%", size: 4, duration: 6.2, delay: 0.7, drift: -8 },
  { id: 5, left: "41%", size: 3, duration: 5.5, delay: 3.0, drift: 10 },
  { id: 6, left: "50%", size: 5, duration: 7.1, delay: 1.1, drift: -12 },
  { id: 7, left: "59%", size: 2.5, duration: 4.8, delay: 2.6, drift: 7 },
  { id: 8, left: "68%", size: 4, duration: 6.4, delay: 0.4, drift: -9 },
  { id: 9, left: "77%", size: 3.5, duration: 5.7, delay: 1.9, drift: 11 },
  { id: 10, left: "86%", size: 4.5, duration: 6.9, delay: 2.8, drift: -7 },
  { id: 11, left: "93%", size: 3, duration: 5.1, delay: 0.9, drift: 9 },
];

// ❄️ মোবাইল মেনুর ভেতরের সূক্ষ্ম তুষারকণা
const MENU_SNOWFLAKES = [
  { id: 1, left: "12%", size: 3, duration: 4.4, delay: 0.1, drift: 7 },
  { id: 2, left: "34%", size: 3.5, duration: 5.1, delay: 0.8, drift: -8 },
  { id: 3, left: "56%", size: 2.5, duration: 4.2, delay: 1.5, drift: 6 },
  { id: 4, left: "78%", size: 3.5, duration: 5.4, delay: 0.4, drift: -7 },
  { id: 5, left: "90%", size: 2.5, duration: 4.7, delay: 1.1, drift: 5 },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // 🔐 Supabase Auth সেশন লিসেনার
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 🚫 মোবাইল মেনু ওপেন থাকলে পেছনের পেজ স্ক্রোল লক করা
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      const originalTouchAction = document.body.style.touchAction;

      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.touchAction = originalTouchAction;
      };
    }
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const isLinkActive = (href: string, exact: boolean) => {
    return exact ? pathname === href : pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-cyan-200/30 bg-[#08101f]/85 backdrop-blur-xl shadow-[0_6px_28px_rgba(56,189,248,0.1)]">
        {/* ❄️ উইন্টার স্নোফল, বরফের জমিন ও ডেকোরেশন ওভারলে */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* আইসি-ব্লু ফ্রস্ট গ্লো */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-200/50 to-transparent" />
          <div className="absolute -top-10 left-1/4 h-20 w-72 rounded-full bg-sky-300/10 blur-2xl" />
          <div className="absolute -top-10 right-1/4 h-20 w-72 rounded-full bg-cyan-300/10 blur-2xl" />

          {/* ঝরে পড়া তুষারকণা */}
          {SNOWFLAKES.map((flake) => (
            <motion.span
              key={flake.id}
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
              }}
              animate={{
                y: [-10, 86],
                x: [0, flake.drift, 0],
                opacity: [0, 0.85, 0.7, 0],
              }}
              transition={{
                duration: flake.duration,
                delay: flake.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(186,230,253,0.9)]"
            />
          ))}

          {/* 🏔️ নিচে জমে থাকা বরফের জমিন ও তুষারের গুঁড়ো */}
          <SnowyGroundDriftSVG idPrefix="header" />

          {/* 🌲 বাম কোণায় তুষার-ঢাকা পাইন গাছ */}
          <div className="block absolute bottom-1 left-0.5 sm:left-1.5 w-8 h-10 sm:w-11 sm:h-14 opacity-95 z-10">
            <SnowyPineTreeSVG />
          </div>

          {/* ⛄ ডান কোণায় মাফলার পরা কিউট স্নোম্যান */}
          <div className="block absolute bottom-1 right-0.5 sm:right-2 w-9 h-10 sm:w-12 sm:h-14 opacity-95 z-10">
            <SnowmanWithScarfSVG />
          </div>
        </div>

        {/* ফোনে গাছ ও স্নোম্যানের জন্য পর্যাপ্ত সাইড প্যাডিং */}
        <nav className="relative z-10 mx-auto flex h-16 md:h-20 items-center justify-between gap-2 px-8 sm:px-10 lg:px-14">
          {/* Logo + Digital Solutions Brand Tag */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-1.5 sm:gap-3 group min-w-0 shrink"
          >
            <Image
              src="/images/grow-horizontal.png"
              width={140}
              height={40}
              priority
              alt="Grow Tech Logo"
              className="w-20 sm:w-28 md:w-32 h-auto shrink-0"
            />

            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
              <span className="h-4 sm:h-6 w-px bg-white/20 shrink-0" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="text-[9px] sm:text-[11px] lg:text-xs font-mono font-bold tracking-widest sm:tracking-[0.2em] uppercase bg-linear-to-r from-cyan-300 via-white to-cyan-200 bg-clip-text text-transparent group-hover:from-cyan-200 group-hover:to-cyan-400 transition-all truncate">
                  Digital Solutions
                </span>
                <span className="hidden xl:block text-[9px] font-mono tracking-[0.16em] text-slate-400 uppercase mt-1 truncate">
                  Web · Apps · Games · Marketing
                </span>
              </div>
            </div>
          </Link>

          {/* 💻 Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium shrink-0">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href, link.exact);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-1 transition-colors ${
                    active
                      ? "text-cyan-400 font-semibold"
                      : "text-slate-300 hover:text-cyan-400"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* 💻 Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {authLoading ? (
              <div className="w-24 h-9 rounded-xl bg-[#132247]/40 animate-pulse" />
            ) : user ? (
              <Link
                href="/profile"
                className="flex items-center gap-2 p-1.5 pr-3.5 rounded-xl border border-[#1c2d66] bg-[#132247]/60 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all"
              >
                <div className="relative w-7 h-7 rounded-lg overflow-hidden bg-[#1c2f62] flex items-center justify-center">
                  {user.user_metadata?.avatar_url ? (
                    <Image
                      src={user.user_metadata.avatar_url}
                      alt="Profile"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <UserIcon className="w-4 h-4 text-cyan-300" />
                  )}
                </div>
                <span className="text-xs font-semibold">Profile</span>
              </Link>
            ) : (
              <Link
                href="/auth"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-cyan-400 border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)] active:scale-95"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In</span>
              </Link>
            )}

            <Button href="/contact" variant="glow" size="md">
              <Headphones className="w-4 h-4" />
              Contact Us
            </Button>
          </div>

          {/* 📱 Mobile & Tablet Actions (প্রোফাইল আইকন এখান থেকে সরিয়ে মেনুতে দেওয়া হয়েছে) */}
          <div className="flex items-center gap-2 sm:gap-2.5 lg:hidden shrink-0">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-950/40 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95 transition-all"
              aria-label="Support & Contact"
            >
              <Headphones className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2 rounded-xl border border-[#1c2d66] bg-[#132247]/60 text-white cursor-pointer active:scale-95 transition-all"
              aria-label="Toggle Menu"
            >
              <motion.div
                key={isOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {isOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </motion.div>
            </button>
          </div>
        </nav>

        {/* 📱 ভাসমান মোবাইল মেনু */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 450,
                damping: 35,
                mass: 0.7,
              }}
              className="absolute top-full left-0 right-0 z-50 overflow-hidden border-b border-cyan-200/35 bg-[#0a1128]/95 shadow-[0_22px_45px_rgba(0,0,0,0.65)] backdrop-blur-2xl lg:hidden transform-gpu will-change-transform"
            >
              {/* ❄️ মোবাইল মেনুর ভেতরের উইন্টার অ্যাকসেন্ট */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-200/40 to-transparent" />

                {MENU_SNOWFLAKES.map((flake) => (
                  <motion.span
                    key={flake.id}
                    style={{
                      left: flake.left,
                      width: flake.size,
                      height: flake.size,
                    }}
                    animate={{
                      y: [-8, 280],
                      x: [0, flake.drift, 0],
                      opacity: [0, 0.75, 0.55, 0],
                    }}
                    transition={{
                      duration: flake.duration,
                      delay: flake.delay,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-0 rounded-full bg-white shadow-[0_0_5px_rgba(186,230,253,0.85)]"
                  />
                ))}

                <SnowyGroundDriftSVG idPrefix="mobile-menu" />
              </div>

              <div className="relative z-10 px-4 pt-4 pb-6 space-y-1">
                {NAV_LINKS.map((link, index) => {
                  const active = isLinkActive(link.href, link.exact);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.03 * index, duration: 0.18 }}
                    >
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        className={`relative flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          active
                            ? "bg-cyan-500/10 text-cyan-400 border border-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                            : "text-slate-300 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {active && (
                          <span className="absolute left-2 w-1 h-4 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                        )}
                        <span className={active ? "pl-2" : ""}>
                          {link.label}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}

                {/* 🔐 Account / Profile এবং Contact অ্যাকশন */}
                <motion.div
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.14, duration: 0.2 }}
                  className="pt-3 border-t border-cyan-200/15 flex flex-col gap-2.5 mt-2"
                >
                  {!authLoading &&
                    (user ? (
                      <Link
                        href="/profile"
                        onClick={closeMenu}
                        className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl border transition-all active:scale-98 ${
                          pathname.startsWith("/profile")
                            ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-300"
                            : "border-[#1c2d66] bg-[#132247]/70 text-slate-200 hover:border-cyan-500/40"
                        }`}
                      >
                        <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-[#1c2f62] flex items-center justify-center shrink-0 border border-cyan-400/20">
                          {user.user_metadata?.avatar_url ? (
                            <Image
                              src={user.user_metadata.avatar_url}
                              alt="Profile"
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <UserIcon className="w-4 h-4 text-cyan-300" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                          <p className="text-xs font-bold text-white truncate">
                            {user.user_metadata?.full_name || "My Profile"}
                          </p>
                          <p className="text-[10px] font-mono text-cyan-300/80 truncate">
                            {user.email || "View Account & Settings"}
                          </p>
                        </div>
                      </Link>
                    ) : (
                      <Link
                        href="/auth"
                        onClick={closeMenu}
                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-cyan-500/40 bg-cyan-950/30 text-cyan-300 text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.15)] active:scale-95 transition-all"
                      >
                        <LogIn className="w-4 h-4" />
                        <span>Log In / Sign Up</span>
                      </Link>
                    ))}

                  <Button
                    href="/contact"
                    variant="glow"
                    size="md"
                    className="w-full justify-center"
                    onClick={closeMenu}
                  >
                    <Headphones className="w-4 h-4" />
                    Contact Us
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 🌑 সম্পূর্ণ স্ক্রিনের ব্যাকড্রপ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* 🏔️ ০. রিইউজেবল বরফের জমিন ও ঝিকমিকে তুষারের গুঁড়ো (Header ও Mobile Menu উভয়ের জন্য) */
function SnowyGroundDriftSVG({ idPrefix }: { idPrefix: string }) {
  const dustParticles = [
    { cx: 80, cy: 13, r: 1.3, d: 0 },
    { cx: 210, cy: 14, r: 1.5, d: 0.5 },
    { cx: 360, cy: 12.5, r: 1.2, d: 1.1 },
    { cx: 520, cy: 14, r: 1.6, d: 0.3 },
    { cx: 690, cy: 13, r: 1.3, d: 1.4 },
    { cx: 850, cy: 14.5, r: 1.5, d: 0.8 },
    { cx: 1020, cy: 12.5, r: 1.2, d: 0.2 },
    { cx: 1180, cy: 14, r: 1.5, d: 1.2 },
    { cx: 1330, cy: 13, r: 1.3, d: 0.6 },
  ];

  const backGradId = `${idPrefix}-snowGroundBack`;
  const frontGradId = `${idPrefix}-snowGroundFront`;

  return (
    <svg
      viewBox="0 0 1440 18"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-2.5 sm:h-3 w-full overflow-visible"
    >
      <defs>
        <linearGradient id={backGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={frontGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#e0f2fe" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <path
        d="M 0 11 Q 180 4, 360 11 T 720 10 T 1080 12 T 1440 9 L 1440 18 L 0 18 Z"
        fill={`url(#${backGradId})`}
      />

      <path
        d="M 0 13 Q 120 8, 260 14 T 540 12 T 820 14 T 1120 11 T 1440 13 L 1440 18 L 0 18 Z"
        fill={`url(#${frontGradId})`}
      />

      {dustParticles.map((p, idx) => (
        <motion.circle
          key={idx}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          fill="#ffffff"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
          transition={{
            duration: 2.2,
            delay: p.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

/* 🌲 ১. রিয়েলিস্টিক তুষার-ঢাকা পাইন গাছ (Snowy Pine Tree SVG) */
function SnowyPineTreeSVG() {
  return (
    <svg
      viewBox="0 0 60 76"
      className="w-full h-full overflow-visible drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
    >
      <defs>
        <linearGradient id="pineGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="60%" stopColor="#065f46" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>
        <linearGradient id="snowCap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>

      <rect x="26" y="62" width="8" height="14" rx="1" fill="#451a03" />

      <polygon points="30,30 6,64 54,64" fill="url(#pineGreen)" />
      <path
        d="M 30 30 L 18 46 Q 24 49 30 45 Q 36 49 42 46 Z"
        fill="url(#snowCap)"
      />

      <polygon points="30,17 11,46 49,46" fill="url(#pineGreen)" />
      <path
        d="M 30 17 L 20 32 Q 25 35 30 31 Q 35 35 40 32 Z"
        fill="url(#snowCap)"
      />

      <polygon points="30,6 16,29 44,29" fill="url(#pineGreen)" />
      <path
        d="M 30 6 L 23 18 Q 26.5 20 30 17.5 Q 33.5 20 37 18 Z"
        fill="url(#snowCap)"
      />
      <motion.circle
        cx="30"
        cy="5"
        r="2.2"
        fill="#fde047"
        animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.25, 0.9] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
    </svg>
  );
}

/* ⛄ ২. মাফলার ও টুপি পরা কিউট স্নোম্যান (Snowman with Scarf SVG) */
function SnowmanWithScarfSVG() {
  return (
    <svg
      viewBox="0 0 64 76"
      className="w-full h-full overflow-visible drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
    >
      <defs>
        <radialGradient id="snowBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#93c5fd" />
        </radialGradient>
        <linearGradient id="scarfRed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f43f5e" />
          <stop offset="50%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="57" r="17" fill="url(#snowBall)" />
      <circle cx="32" cy="52" r="1.6" fill="#0f172a" />
      <circle cx="32" cy="59" r="1.6" fill="#0f172a" />

      <motion.path
        d="M 16 50 L 5 41 M 9 44 L 6 39"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ rotate: [-4, 6, -4] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "16px 50px" }}
      />
      <motion.path
        d="M 48 50 L 59 41 M 55 44 L 58 39"
        stroke="#78350f"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ rotate: [4, -6, 4] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "48px 50px" }}
      />

      <circle cx="32" cy="31" r="12" fill="url(#snowBall)" />

      <circle cx="28" cy="28" r="1.4" fill="#0f172a" />
      <circle cx="36" cy="28" r="1.4" fill="#0f172a" />
      <polygon points="32,30 40,32 32,33.5" fill="#f97316" />

      <rect
        x="21"
        y="40"
        width="22"
        height="5.5"
        rx="2.75"
        fill="url(#scarfRed)"
      />
      <motion.path
        d="M 36 44 L 41 58 L 35 59 L 32 45 Z"
        fill="url(#scarfRed)"
        animate={{ rotate: [-3, 5, -3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "36px 44px" }}
      />
      <line
        x1="25"
        y1="40.5"
        x2="25"
        y2="45"
        stroke="#fde047"
        strokeWidth="1.5"
      />
      <line
        x1="35"
        y1="54"
        x2="40"
        y2="53.5"
        stroke="#fde047"
        strokeWidth="1.5"
      />

      <rect x="21" y="18" width="22" height="3.5" rx="1.75" fill="#0284c7" />
      <path d="M 24 18 L 25 8 C 25 6, 39 6, 39 8 L 40 18 Z" fill="#0f172a" />
      <circle cx="32" cy="5.5" r="2.8" fill="#ffffff" />
    </svg>
  );
}
