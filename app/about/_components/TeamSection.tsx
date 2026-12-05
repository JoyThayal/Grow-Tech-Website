"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface TeamMember {
  id: "web" | "app" | "game";
  name: string;
  role: string;
  description: string;
}

const teamMembers: TeamMember[] = [
  {
    id: "web",
    name: "Joy Thayal",
    role: "WEB DEVELOPER",
    description:
      "Mastering the art of full-stack web solutions with technical planning and high-performance digital architecture.",
  },
  {
    id: "app",
    name: "Aman Shaw",
    role: "APP DEVELOPER",
    description:
      "Leading the mobile revolution with seamless, user-centric app management and cross-platform development strategies.",
  },
  {
    id: "game",
    name: "Bijoy Thayal",
    role: "GAME DEVELOPER",
    description:
      "Pushing the boundaries of imagination by creating immersive, high-quality 2D/3D gaming experiences.",
  },
];

function MemberCard({ member }: { member: TeamMember }) {
  const [isActive, setIsActive] = useState(false);

  return (
    <article
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onClick={() => setIsActive((prev) => !prev)}
      className={`group relative overflow-hidden rounded-2xl border bg-white/4 p-8 text-center transition-all duration-300 cursor-pointer select-none ${
        isActive
          ? "-translate-y-2 border-[#C9A86A]/50 bg-white/[0.07] shadow-xl shadow-[#C9A86A]/15"
          : "border-white/10 hover:-translate-y-2 hover:border-[#C9A86A]/45 hover:bg-white/[0.07] hover:shadow-xl hover:shadow-[#C9A86A]/10"
      }`}
    >
      {/* কার্ডের ওপরে সূক্ষ্ম গোল্ডেন ও সায়ান অ্যাম্বিয়েন্ট গ্লো */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 left-1/2 h-36 w-44 -translate-x-1/2 rounded-full bg-linear-to-r from-[#C9A86A]/20 via-cyan-400/15 to-[#C9A86A]/20 blur-2xl transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-40 group-hover:opacity-100"
        }`}
      />

      {/* রিয়েলিস্টিক ৩ডি-শেডেড অ্যানিমেটেড SVG শোকেস */}
      <div className="mx-auto mb-6 flex h-32 w-40 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {member.id === "web" && <RealisticLaptopSVG />}
        {member.id === "app" && <RealisticMobileSVG />}
        {member.id === "game" && <RealisticGamepadSVG />}
      </div>

      <h3 className="cabinet text-2xl font-bold tracking-wide text-white">
        {member.name}
      </h3>

      <p className="garet mt-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
        {member.role}
      </p>

      <p className="garet mt-5 text-sm leading-relaxed text-gray-400">
        {member.description}
      </p>
    </article>
  );
}

export default function TeamSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 text-center sm:px-6 lg:px-10 lg:py-20 xl:px-16">
      {/* Header */}
      <div className="mb-14">
        <span className="golden-tag">THE VISIONARIES BEHIND GROW TECH</span>

        <h2 className="cabinet mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          <span className="gradient-text">Meet Our Expert Team</span>
        </h2>
      </div>

      {/* Team Cards */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {teamMembers.map((member) => (
          <MemberCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}

/* 💻 ১. Joy Thayal: রিয়েলিস্টিক ৩ডি-শেডেড ল্যাপটপ ও লাইভ কোড টাইপিং */
function RealisticLaptopSVG() {
  const lines = [
    { x: 34, y: 34, w: 30, col: "#c9a86a", d: 0 },
    { x: 68, y: 34, w: 22, col: "#22d3ee", d: 0.4 },
    { x: 40, y: 44, w: 46, col: "#34d399", d: 0.8 },
    { x: 40, y: 54, w: 36, col: "#fbbf24", d: 1.2 },
    { x: 34, y: 64, w: 52, col: "#94a3b8", d: 1.6 },
  ];

  return (
    <svg
      viewBox="0 0 130 110"
      className="h-full w-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.8)]"
    >
      <defs>
        <linearGradient id="teamMacBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="teamMacBase" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="teamMacLip" x1="0" y1="0" x2="1" y2="0">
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
        fill="url(#teamMacBody)"
        stroke="#c9a86a"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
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
        fill="#22d3ee"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />

      {/* ✅ সঠিক ৩ডি পার্সপেক্টিভ বেস (পেছনে সরু, সামনে চওড়া) */}
      <path d="M 20 78 L 110 78 L 122 87 L 8 87 Z" fill="url(#teamMacBase)" />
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
        fill="url(#teamMacLip)"
      />
      <rect x="55" y="87" width="20" height="2" rx="1" fill="#090d16" />
    </svg>
  );
}

/* 📱 ২. Aman Shaw: রিয়েলিস্টিক ৩ডি স্মার্টফোন ও অ্যানিমেটেড অ্যাপ UI */
function RealisticMobileSVG() {
  return (
    <svg
      viewBox="0 0 130 110"
      className="h-full w-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.8)]"
    >
      <defs>
        <linearGradient id="teamPhoneFrame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <linearGradient id="teamAppCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5c585" />
          <stop offset="100%" stopColor="#9c7a3c" />
        </linearGradient>
      </defs>

      <ellipse cx="65" cy="98" rx="34" ry="5" fill="#000000" opacity="0.65" />

      <motion.g
        animate={{ y: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="41"
          y="8"
          width="48"
          height="84"
          rx="10"
          fill="url(#teamPhoneFrame)"
          stroke="#c9a86a"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <rect x="44" y="11" width="42" height="78" rx="7.5" fill="#060911" />
        <rect x="58" y="14" width="14" height="3.5" rx="1.75" fill="#1e293b" />

        <motion.rect
          x="49"
          y="23"
          width="32"
          height="22"
          rx="4"
          fill="url(#teamAppCard)"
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
            <circle cx="54" cy={yPos + 4} r="2" fill="#22d3ee" />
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

        <rect x="58" y="83" width="14" height="2" rx="1" fill="#475569" />
      </motion.g>
    </svg>
  );
}

/* 🎮 ৩. Bijoy Thayal: রিয়েলিস্টিক ৩ডি গেম কন্ট্রোলার ও পালসিং বাটন */
function RealisticGamepadSVG() {
  return (
    <svg
      viewBox="0 0 130 110"
      className="h-full w-full overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.8)]"
    >
      <defs>
        <linearGradient id="teamPadBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b4252" />
          <stop offset="50%" stopColor="#1e232d" />
          <stop offset="100%" stopColor="#0f1218" />
        </linearGradient>
      </defs>

      <ellipse cx="65" cy="95" rx="46" ry="6" fill="#000000" opacity="0.65" />

      <motion.g
        animate={{ y: [-3, 2, -3], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "65px 52px" }}
      >
        <rect x="28" y="25" width="18" height="6" rx="3" fill="#c9a86a" />
        <rect x="84" y="25" width="18" height="6" rx="3" fill="#c9a86a" />

        <path
          d="M 32 29 L 98 29 C 110 29, 118 52, 112 74 C 109 82, 99 83, 93 74 L 83 61 L 47 61 L 37 74 C 31 83, 21 82, 18 74 C 12 52, 20 29, 32 29 Z"
          fill="url(#teamPadBody)"
          stroke="#c9a86a"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />

        <rect x="33" y="38" width="4.5" height="14" rx="1" fill="#090b10" />
        <rect x="28.2" y="42.8" width="14" height="4.5" rx="1" fill="#090b10" />

        <motion.circle
          cx="65"
          cy="43"
          r="4.5"
          fill="#090b10"
          stroke="#22d3ee"
          strokeWidth="1.5"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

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
          fill="#22d3ee"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 1.8, delay: 0.9, repeat: Infinity }}
        />
        <circle cx="89" cy="44" r="2.3" fill="#c9a86a" />
      </motion.g>
    </svg>
  );
}
