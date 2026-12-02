"use client";

import React, { useState, useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import {
  SiNextdotjs,
  SiFlutter,
  SiDart,
  SiTypescript,
  SiUnity,
  SiBlender,
  SiAndroidstudio,
  SiSupabase,
  SiTailwindcss,
  SiFirebase,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { motion } from "motion/react";

interface TechCardItem {
  title: string;
  Icon: React.ElementType;
  activeColor: string;
  rgb: string;
}

const techCards: TechCardItem[] = [
  {
    title: "Next.js & React",
    Icon: SiNextdotjs,
    activeColor: "text-white",
    rgb: "255, 255, 255",
  },
  {
    title: "Flutter",
    Icon: SiFlutter,
    activeColor: "text-[#38bdf8]",
    rgb: "56, 189, 248",
  },
  {
    title: "Dart",
    Icon: SiDart,
    activeColor: "text-[#0175C2]",
    rgb: "1, 117, 194",
  },
  {
    title: "TypeScript",
    Icon: SiTypescript,
    activeColor: "text-[#3178C6]",
    rgb: "49, 120, 198",
  },
  {
    title: "C#",
    Icon: TbBrandCSharp,
    activeColor: "text-[#c084fc]",
    rgb: "192, 132, 252",
  },
  {
    title: "Unity",
    Icon: SiUnity,
    activeColor: "text-white",
    rgb: "192, 132, 252",
  },
  {
    title: "Blender 3D",
    Icon: SiBlender,
    activeColor: "text-[#E87D0D]",
    rgb: "232, 125, 13",
  },
  {
    title: "Android Studio",
    Icon: SiAndroidstudio,
    activeColor: "text-[#3DDC84]",
    rgb: "61, 220, 132",
  },
  {
    title: "VS Code",
    Icon: VscVscode,
    activeColor: "text-[#007ACC]",
    rgb: "0, 122, 204",
  },
  {
    title: "Supabase",
    Icon: SiSupabase,
    activeColor: "text-[#3ECF8E]",
    rgb: "62, 207, 142",
  },
  {
    title: "Tailwind CSS",
    Icon: SiTailwindcss,
    activeColor: "text-[#06B6D4]",
    rgb: "6, 182, 212",
  },
  {
    title: "Firebase",
    Icon: SiFirebase,
    activeColor: "text-[#FFCA28]",
    rgb: "255, 202, 40",
  },
];

interface CellProps extends TechCardItem {
  isForceActive: boolean;
  onTap: () => void;
}

function InteractiveTechCell({
  title,
  Icon,
  activeColor,
  rgb,
  isForceActive,
  onTap,
}: CellProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isActive = isHovered || isForceActive;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const activeRef = useRef(isActive);
  const originRef = useRef({ x: 90, y: 70 });
  const mouseRef = useRef({ x: 90, y: 70 });
  const waveRadiusRef = useRef(0);
  const masterAlphaRef = useRef(0);

  useEffect(() => {
    if (isActive && !activeRef.current) {
      waveRadiusRef.current = 0;
    }
    activeRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: {
      x: number;
      y: number;
      phase: number;
      speed: number;
      baseAlpha: number;
    }[] = [];

    const initParticles = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      originRef.current = { x: width / 2, y: height / 2 };
      mouseRef.current = { x: width / 2, y: height / 2 };

      const gap = 4.5;
      const nextParticles = [];
      for (let x = 2; x < width; x += gap) {
        for (let y = 2; y < height; y += gap) {
          if (Math.random() > 0.34) {
            nextParticles.push({
              x,
              y,
              phase: Math.random() * Math.PI * 2,
              speed: 2.5 + Math.random() * 4.5,
              baseAlpha: 0.35 + Math.random() * 0.65,
            });
          }
        }
      }
      particles = nextParticles;
    };

    initParticles();
    const resizeObserver = new ResizeObserver(initParticles);
    resizeObserver.observe(canvas);

    let animId: number;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetAlpha = activeRef.current ? 1 : 0;
      masterAlphaRef.current +=
        (targetAlpha - masterAlphaRef.current) * Math.min(1, dt * 10);

      ctx.clearRect(0, 0, width, height);

      if (masterAlphaRef.current > 0.01) {
        const maxWave = Math.hypot(width, height) + 20;
        if (activeRef.current && waveRadiusRef.current < maxWave) {
          waveRadiusRef.current += 420 * dt;
        }

        const { x: ox, y: oy } = originRef.current;
        const { x: mx, y: my } = mouseRef.current;
        const wRad = waveRadiusRef.current;
        const mAlpha = masterAlphaRef.current;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.speed * dt;

          const distFromOrigin = Math.hypot(p.x - ox, p.y - oy);
          if (distFromOrigin > wRad) continue;

          const edgeDiff = wRad - distFromOrigin;
          const edgeBoost = edgeDiff < 28 ? 1 + (1 - edgeDiff / 28) * 0.55 : 1;

          const distFromMouse = Math.hypot(p.x - mx, p.y - my);
          const proximity = Math.max(0.28, 1 - distFromMouse / 165);

          const twinkle = (Math.sin(p.phase) + 1) * 0.5;
          const alpha = Math.min(
            1,
            proximity * twinkle * p.baseAlpha * edgeBoost * mAlpha,
          );

          if (alpha > 0.02) {
            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.fillRect(p.x, p.y, 1.5, 1.5);
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, [rgb]);

  const updateGlowDOM = (x: number, y: number, show: boolean) => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = show ? "1" : "0";
    glowRef.current.style.background = `radial-gradient(115px circle at ${x}px ${y}px, rgba(${rgb}, 0.16), transparent 80%)`;
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    originRef.current = { x, y };
    mouseRef.current = { x, y };
    updateGlowDOM(x, y, true);
    setIsHovered(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseRef.current = { x, y };
    updateGlowDOM(x, y, true);
  };

  const handlePointerLeave = () => {
    if (!isForceActive) {
      updateGlowDOM(mouseRef.current.x, mouseRef.current.y, false);
    }
    setIsHovered(false);
  };

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    originRef.current = { x, y };
    mouseRef.current = { x, y };
    waveRadiusRef.current = 0;
    updateGlowDOM(x, y, true);
    onTap();
  };

  useEffect(() => {
    if (isForceActive && canvasRef.current) {
      const cx = canvasRef.current.offsetWidth / 2;
      const cy = canvasRef.current.offsetHeight / 2;
      originRef.current = { x: cx, y: cy };
      mouseRef.current = { x: cx, y: cy };
      updateGlowDOM(cx, cy, true);
    } else if (!isHovered) {
      updateGlowDOM(mouseRef.current.x, mouseRef.current.y, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isForceActive, isHovered]);

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      onClick={handleTap}
      className="group relative flex h-28 sm:h-36 flex-col items-center justify-center gap-2 sm:gap-3 overflow-hidden border-r border-b border-neutral-800/80 bg-neutral-950 cursor-pointer select-none transition-colors duration-300"
    >
      {/* ১. স্থায়ী গ্লিচ-ফ্রি পিক্সেল ওয়েভ ক্যানভাস */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* ২. ডাইরেক্ট DOM রেডিয়াল স্পটলাইট */}
      <div
        ref={glowRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* ৩. সেন্ট্রাল আইকন */}
      <div
        className={`relative z-10 transition-transform duration-300 ease-out ${
          isActive ? "-translate-y-1 scale-110" : "translate-y-0 scale-100"
        }`}
      >
        <Icon
          className={`h-7 w-7 sm:h-9 sm:w-9 transition-colors duration-300 ${
            isActive ? activeColor : "text-neutral-500"
          }`}
        />
      </div>

      {/* ৪. নিচের টেকনোলজির নাম */}
      <span
        className={`relative z-10 text-[11px] sm:text-xs font-medium tracking-tight transition-all duration-300 ease-out ${
          isActive
            ? "translate-y-0 opacity-100 text-white"
            : "translate-y-0 opacity-75 text-neutral-500 sm:translate-y-1.5 sm:opacity-0"
        }`}
      >
        {title}
      </span>
    </div>
  );
}

export default function TechSection() {
  const [autoIndex, setAutoIndex] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [lightAll, setLightAll] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile || lightAll) return;
    const interval = setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % techCards.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isMobile, lightAll]);

  return (
    <section className="relative w-full overflow-hidden bg-neutral-950 px-4 py-14 text-white sm:px-6 lg:py-20">
      {/* Background Ambience Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-96 w-full max-w-6xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/3 blur-[160px]" />

      {/* Header */}
      <div className="mx-auto mb-8 sm:mb-10 max-w-3xl text-center">
        <span className="golden-tag inline-block">OUR POWERHOUSE</span>

        <div>
          <h2 className="cabinet gradient-text mt-4 text-2xl font-extrabold sm:text-4xl md:text-5xl">
            Modern Technologies We
          </h2>
        </div>

        <h3 className="cabinet gradient-text text-xl font-black italic uppercase tracking-wide sm:text-3xl md:text-4xl">
          Master &amp; Deploy
        </h3>

        <div className="mx-auto mt-4 sm:mt-5 h-1 w-16 rounded-full bg-[#C9A86A]" />
      </div>

      {/* 🎛️ Ultra-Premium Segmented Control Switch */}
      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between border-b border-neutral-900 pb-4">
        <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          <span>12 CORE STACKS</span>
        </div>

        {/* গ্লাস-মেটাল সেগমেন্টেড সুইচ */}
        <div className="relative inline-flex items-center rounded-xl border border-white/10 bg-neutral-900/90 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
          {/* অপশন ১: Focus Mode */}
          <button
            type="button"
            onClick={() => setLightAll(false)}
            className={`relative z-10 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
              !lightAll
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {!lightAll && (
              <motion.span
                layoutId="techModePill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg border border-white/15 bg-neutral-800/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
              />
            )}
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                !lightAll
                  ? "bg-cyan-400 shadow-[0_0_6px_#22d3ee]"
                  : "bg-neutral-600"
              }`}
            />
            <span>Focus</span>
          </button>

          {/* অপশন ২: Ignite All Mode */}
          <button
            type="button"
            onClick={() => setLightAll(true)}
            className={`relative z-10 flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
              lightAll
                ? "text-amber-200"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {lightAll && (
              <motion.span
                layoutId="techModePill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg border border-amber-400/40 bg-linear-to-b from-amber-400/20 to-amber-500/10 shadow-[0_0_18px_rgba(251,191,36,0.25),inset_0_1px_0_rgba(253,230,138,0.3)]"
              />
            )}
            <Sparkles
              className={`h-3 w-3 transition-transform duration-300 ${
                lightAll ? "rotate-12 text-amber-300" : "text-neutral-500"
              }`}
            />
            <span>Ignite All</span>
          </button>
        </div>
      </div>

      {/* 🚀 Butter-Smooth 12-Cell Dark Grid */}
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 border-t border-l border-neutral-800/80 sm:grid-cols-3 lg:grid-cols-4">
          {techCards.map((card, idx) => (
            <InteractiveTechCell
              key={card.title}
              {...card}
              isForceActive={lightAll || (isMobile && autoIndex === idx)}
              onTap={() => setAutoIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
