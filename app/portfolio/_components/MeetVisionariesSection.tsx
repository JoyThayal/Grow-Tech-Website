"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { RotateCw } from "lucide-react";
import { RiInstagramFill, RiFacebookCircleFill } from "react-icons/ri";

interface Visionary {
  id: "web" | "app" | "game";
  name: string;
  role: string;
  quote: string;
  skills: string[];
  socials: {
    facebook?: string;
    instagram?: string;
  };
}

const visionariesData: Visionary[] = [
  {
    id: "web",
    name: "Joy Thayal",
    role: "CO-OWNER • FULL-STACK WEB DEVELOPER",
    quote:
      '"Building robust, scalable web architectures with precision and clean engineering."',
    skills: ["Next.js", "TypeScript", "Supabase"],
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
    },
  },
  {
    id: "app",
    name: "Aman Shaw",
    role: "CO-OWNER & CEO • APP DEVELOPER",
    quote:
      '"Transforming complex ideas into seamless, user-centric mobile experiences."',
    skills: ["Android", "Mobile UI", "Operations"],
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
    },
  },
  {
    id: "game",
    name: "Bijoy Thayal",
    role: "CO-OWNER • INDIE GAME DEVELOPER",
    quote:
      '"Crafting immersive worlds and interactive gameplay mechanics that captivate gamers."',
    skills: ["Game Design", "3D Mechanics", "Visuals"],
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
    },
  },
];

export default function MeetVisionariesSection(): React.ReactNode {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full text-white py-10 lg:py-20 px-6 lg:px-15 flex flex-col items-center justify-center overflow-hidden">
      {/* 🌟 Header Area */}
      <div className="text-center flex flex-col items-center mb-16">
        <span className="golden-tag mb-3">THE MINDS BEHIND GROW TECH</span>

        <h2 className="cabinet text-4xl font-bold tracking-tight leading-tight">
          <span className="gradient-text">Meet The Visionaries</span>
        </h2>

        {/* Small Golden Divider Line */}
        <div className="w-12 h-0.5 bg-[#c9a86a] mt-6 rounded-full" />
      </div>

      {/* 👥 Visionary Cards Grid */}
      <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visionariesData.map((member, index) => {
          const isFlipped = flippedIndex === index;

          return (
            <div
              key={member.id}
              onClick={() => handleCardClick(index)}
              className="group h-96 w-full perspective-[1000px] cursor-pointer select-none"
            >
              {/* 🔄 Flip Card Inner Container */}
              <div
                className={`relative h-full w-full rounded-3xl transition-transform duration-700 transform-3d group-hover:transform-[rotateY(-180deg)] ${
                  isFlipped ? "transform-[rotateY(-180deg)]" : ""
                }`}
              >
                {/* 1️⃣ FRONT SIDE (Realistic Animated SVG Showcase) */}
                <div className="absolute inset-0 h-full w-full rounded-3xl bg-[#ffffff08] border border-[#ffffff14] group-hover:border-[#c9a86a]/45 p-7 flex flex-col items-center justify-center text-center backface-hidden overflow-hidden transition-colors duration-500">
                  {/* ব্যাকগ্রাউন্ড সূক্ষ্ম গোল্ডেন অ্যাম্বিয়েন্ট গ্লো */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-1/2 -translate-x-1/2 h-32 w-32 rounded-full bg-[#c9a86a]/15 blur-2xl pointer-events-none"
                  />

                  {/* রিয়েলিস্টিক ৩ডি-শেডেড অ্যানিমেটেড SVG উইন্ডো */}
                  <div className="relative w-36 h-32 mb-5 flex items-center justify-center">
                    {member.id === "web" && <RealisticWebDevSVG />}
                    {member.id === "app" && <RealisticAppDevSVG />}
                    {member.id === "game" && <RealisticGameDevSVG />}
                  </div>

                  {/* Name */}
                  <h3 className="cabinet text-2xl font-bold text-white mb-2">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <p className="garet text-[#c9a86a] text-[11px] font-extrabold tracking-widest uppercase leading-relaxed">
                    {member.role}
                  </p>

                  {/* নিচে ছোট্ট ফ্লিপ হিন্ট */}
                  <div className="absolute bottom-5 flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-neutral-500 group-hover:text-[#c9a86a]/85 transition-colors">
                    <RotateCw className="w-3 h-3" />
                    <span>HOVER OR TAP TO FLIP</span>
                  </div>
                </div>

                {/* 2️⃣ BACK SIDE (Golden Card Overlay) */}
                <div className="absolute inset-0 h-full w-full rounded-3xl bg-linear-to-br from-[#d6b77b] via-[#c9a86a] to-[#b39052] text-[#0a0d17] p-8 flex flex-col items-center justify-center text-center transform-[rotateY(180deg)] backface-hidden shadow-[0_20px_40px_rgba(201,168,106,0.2)]">
                  {/* Quote */}
                  <p className="garet italic text-sm sm:text-base font-semibold leading-relaxed mb-5 text-[#141414] max-w-60">
                    {member.quote}
                  </p>

                  {/* Tech Stack / Expertise Badges */}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#0a0d17]/15 border border-[#0a0d17]/20 px-2.5 py-0.5 text-[10px] font-mono font-bold text-[#0a0d17]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Social Icons */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-4 text-[#0a0d17]"
                  >
                    {member.socials.facebook && (
                      <a
                        href={member.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/25 p-2 transition-all duration-300 hover:scale-110 hover:bg-white/40"
                        aria-label={`${member.name} Facebook`}
                      >
                        <RiFacebookCircleFill className="w-7 h-7" />
                      </a>
                    )}

                    {member.socials.instagram && (
                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/25 p-2 transition-all duration-300 hover:scale-110 hover:bg-white/40"
                        aria-label={`${member.name} Instagram`}
                      >
                        <RiInstagramFill className="w-7 h-7" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 💻 ১. Joy Thayal: রিয়েলিস্টিক ৩ডি-শেডেড ল্যাপটপ ও লাইভ কোড টাইপিং SVG (Fixed Base) */
function RealisticWebDevSVG() {
  const lines = [
    { x: 34, y: 34, w: 30, col: "#c9a86a", d: 0 },
    { x: 68, y: 34, w: 22, col: "#38bdf8", d: 0.4 },
    { x: 40, y: 44, w: 46, col: "#34d399", d: 0.8 },
    { x: 40, y: 54, w: 36, col: "#f59e0b", d: 1.2 },
    { x: 34, y: 64, w: 52, col: "#94a3b8", d: 1.6 },
  ];

  return (
    <svg
      viewBox="0 0 130 110"
      className="w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.8)]"
    >
      <defs>
        <linearGradient id="macBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="macBase" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="macLip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* ফ্লোর শ্যাডো */}
      <ellipse cx="65" cy="96" rx="56" ry="6" fill="#000000" opacity="0.65" />

      {/* ল্যাপটপ স্ক্রিন ফ্রেম */}
      <rect
        x="22"
        y="16"
        width="86"
        height="62"
        rx="6"
        fill="url(#macBody)"
        stroke="#c9a86a"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* ভেতরের ডার্ক ডিসপ্লে */}
      <rect x="26" y="20" width="78" height="53" rx="3" fill="#070a12" />

      {/* টপ উইন্ডো ডটস */}
      <circle cx="32" cy="25" r="1.6" fill="#ef4444" />
      <circle cx="37" cy="25" r="1.6" fill="#f59e0b" />
      <circle cx="42" cy="25" r="1.6" fill="#10b981" />

      {/* লাইভ টাইপিং কোড লাইনস */}
      {lines.map((l, idx) => (
        <motion.rect
          key={idx}
          x={l.x}
          y={l.y}
          height="3.5"
          rx="1.75"
          fill={l.col}
          animate={{ width: [0, l.w, l.w, 0], opacity: [0.4, 1, 1, 0] }}
          transition={{
            duration: 3.8,
            times: [0, 0.25, 0.85, 1],
            delay: l.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* ব্লিঙ্কিং কার্সর */}
      <motion.rect
        x="90"
        y="63.5"
        width="2.5"
        height="4.5"
        rx="0.5"
        fill="#c9a86a"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />

      {/* ✅ সঠিক ৩ডি পার্সপেক্টিভ বেস (পেছনে সরু, সামনে চওড়া) */}
      <path d="M 20 78 L 110 78 L 122 87 L 8 87 Z" fill="url(#macBase)" />
      {/* কিবোর্ড ও ট্র্যাকপ্যাড স্লট */}
      <polygon
        points="26,80 104,80 108,83.5 22,83.5"
        fill="#0f172a"
        opacity="0.85"
      />
      {/* সামনের পুরু মেটালিক কিনারা (Front Edge + Thumb Notch) */}
      <rect
        x="8"
        y="87"
        width="114"
        height="3.5"
        rx="1.5"
        fill="url(#macLip)"
      />
      <rect x="55" y="87" width="20" height="2" rx="1" fill="#090d16" />
    </svg>
  );
}

/* 📱 ২. Aman Shaw: রিয়েলিস্টিক ৩ডি স্মার্টফোন ও অ্যানিমেটেড অ্যাপ UI SVG */
function RealisticAppDevSVG() {
  return (
    <svg
      viewBox="0 0 130 110"
      className="w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.8)]"
    >
      <defs>
        <linearGradient id="phoneFrame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <linearGradient id="appCardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5c585" />
          <stop offset="100%" stopColor="#9c7a3c" />
        </linearGradient>
      </defs>

      {/* ফ্লোর শ্যাডো */}
      <ellipse cx="65" cy="98" rx="34" ry="5" fill="#000000" opacity="0.65" />

      {/* হালকা ভাসমান ফোন বডি */}
      <motion.g
        animate={{ y: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* ফোনের মেটালিক ফ্রেম */}
        <rect
          x="41"
          y="8"
          width="48"
          height="84"
          rx="10"
          fill="url(#phoneFrame)"
          stroke="#c9a86a"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        {/* ভেতরের OLED ডিসপ্লে */}
        <rect x="44" y="11" width="42" height="78" rx="7.5" fill="#060911" />

        {/* ডায়নামিক আইল্যান্ড নচ */}
        <rect x="58" y="14" width="14" height="3.5" rx="1.75" fill="#1e293b" />

        {/* অ্যানিমেটেড অ্যাপ হিরো কার্ড */}
        <motion.rect
          x="49"
          y="23"
          width="32"
          height="22"
          rx="4"
          fill="url(#appCardGrad)"
          animate={{ scale: [0.96, 1.02, 0.96] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "65px 34px" }}
        />
        <rect x="53" y="28" width="14" height="3" rx="1.5" fill="#0a0d17" />
        <rect
          x="53"
          y="34"
          width="22"
          height="2.5"
          rx="1.25"
          fill="#0a0d17"
          opacity="0.7"
        />

        {/* অ্যাপের নিচের লিস্ট আইটেম স্লাইড */}
        {[50, 62].map((yPos, idx) => (
          <motion.g
            key={idx}
            animate={{ x: [0, idx === 0 ? 2 : -2, 0] }}
            transition={{ duration: 3, delay: idx * 0.5, repeat: Infinity }}
          >
            <rect
              x="49"
              y={yPos}
              width="32"
              height="8"
              rx="2.5"
              fill="#151b28"
            />
            <circle cx="54" cy={yPos + 4} r="2" fill="#c9a86a" />
            <rect
              x="59"
              y={yPos + 3}
              width="16"
              height="2"
              rx="1"
              fill="#64748b"
            />
          </motion.g>
        ))}

        {/* হোম ইন্ডিকেটর বার */}
        <rect x="58" y="83" width="14" height="2" rx="1" fill="#475569" />
      </motion.g>
    </svg>
  );
}

/* 🎮 ৩. Bijoy Thayal: রিয়েলিস্টিক ৩ডি গেম কন্ট্রোলার ও পালসিং বাটন SVG */
function RealisticGameDevSVG() {
  return (
    <svg
      viewBox="0 0 130 110"
      className="w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.8)]"
    >
      <defs>
        <linearGradient id="padBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b4252" />
          <stop offset="50%" stopColor="#1e232d" />
          <stop offset="100%" stopColor="#0f1218" />
        </linearGradient>
      </defs>

      {/* ফ্লোর শ্যাডো */}
      <ellipse cx="65" cy="95" rx="46" ry="6" fill="#000000" opacity="0.65" />

      {/* ভাসমান ৩ডি গেমপ্যাড */}
      <motion.g
        animate={{ y: [-3, 2, -3], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "65px 52px" }}
      >
        {/* শোল্ডার ট্রিগার বাটন (L1 / R1) */}
        <rect x="28" y="25" width="18" height="6" rx="3" fill="#c9a86a" />
        <rect x="84" y="25" width="18" height="6" rx="3" fill="#c9a86a" />

        {/* কন্ট্রোলার এরগনোমিক বডি */}
        <path
          d="M 32 29 L 98 29 C 110 29, 118 52, 112 74 C 109 82, 99 83, 93 74 L 83 61 L 47 61 L 37 74 C 31 83, 21 82, 18 74 C 12 52, 20 29, 32 29 Z"
          fill="url(#padBody)"
          stroke="#c9a86a"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />

        {/* বামদিকের D-Pad */}
        <rect x="33" y="38" width="4.5" height="14" rx="1" fill="#090b10" />
        <rect x="28.2" y="42.8" width="14" height="4.5" rx="1" fill="#090b10" />

        {/* মাঝখানের গোল্ডেন পাওয়ার স্ট্যাটাস রিং */}
        <motion.circle
          cx="65"
          cy="43"
          r="4.5"
          fill="#090b10"
          stroke="#c9a86a"
          strokeWidth="1.5"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* থাম্ব জয়স্টিক (অ্যানিমেটেড নড়াচড়া) */}
        <circle
          cx="49"
          cy="54"
          r="6.5"
          fill="#090b10"
          stroke="#475569"
          strokeWidth="1"
        />
        <motion.circle
          cx="49"
          cy="54"
          r="4"
          fill="#334155"
          animate={{ cx: [48, 50.5, 48], cy: [53, 55, 53] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <circle
          cx="81"
          cy="54"
          r="6.5"
          fill="#090b10"
          stroke="#475569"
          strokeWidth="1"
        />
        <circle cx="81" cy="54" r="4" fill="#334155" />

        {/* ডানদিকের গ্লোয়িং অ্যাকশন বাটন (Triangle, Circle, Cross, Square) */}
        <motion.circle
          cx="95"
          cy="38"
          r="2.3"
          fill="#34d399"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <circle cx="101" cy="44" r="2.3" fill="#f43f5e" />
        <motion.circle
          cx="95"
          cy="50"
          r="2.3"
          fill="#38bdf8"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 1.8, delay: 0.9, repeat: Infinity }}
        />
        <circle cx="89" cy="44" r="2.3" fill="#c9a86a" />
      </motion.g>
    </svg>
  );
}
