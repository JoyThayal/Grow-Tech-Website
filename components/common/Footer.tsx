"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, Share2, Check, ArrowUpRight, ZoomIn, X } from "lucide-react";
import {
  RiInstagramFill,
  RiYoutubeFill,
  RiLinkedinBoxFill,
  RiFacebookCircleFill,
} from "react-icons/ri";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact Us", href: "/contact" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/growtech_digital_solution",
    icon: RiInstagramFill,
    hover:
      "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.6)]",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@growtech_digital_solutions?si=P9myx7B7e44Oo3jD",
    icon: RiYoutubeFill,
    hover:
      "hover:bg-red-600 hover:text-white hover:shadow-[0_0_20px_rgba(220,38,38,0.7)]",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/grow-tech/",
    icon: RiLinkedinBoxFill,
    hover:
      "hover:bg-[#0A66C2] hover:text-white hover:scale-105 hover:shadow-[0_0_22px_rgba(201,168,106,0.7)]",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596985884906",
    icon: RiFacebookCircleFill,
    hover:
      "hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(37,99,235,0.7)]",
  },
];

const socialClass =
  "flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl border border-slate-800/80 bg-[#0d1527] text-slate-300 transition-all duration-300 hover:-translate-y-1.5 sm:hover:-translate-y-2 hover:-rotate-6 active:scale-95";

const emptySubscribe = () => () => {};

// 🖼️ তোমার public/images ফোল্ডারে রাখা ছবির নাম এখানে মিলিয়ে নিও
const QR_IMAGE_PATH = "/images/img-qr-code.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [sharedStatus, setSharedStatus] = useState<"idle" | "copied">("idle");
  const [isCardOpen, setIsCardOpen] = useState(false);

  const siteUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://digitalsolutions.thegrowtech.in",
  );

  const handleShareWithCard = async () => {
    const shareTitle = "Grow Tech Digital Solutions";
    const shareText = `🌐 *Grow Tech Digital Solutions*\nWebsite, Mobile App, Game Development & Digital Marketing in Kolkata.\n\n🔗 Visit Website: ${siteUrl}`;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }

    try {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = QR_IMAGE_PATH;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || 720;
      canvas.height = img.naturalHeight || 1080;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }

      const blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

      if (blob) {
        const cardFile = new File([blob], "growtech-digital-info-card.png", {
          type: "image/png",
        });

        if (
          typeof navigator !== "undefined" &&
          navigator.canShare &&
          navigator.canShare({ files: [cardFile] })
        ) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            files: [cardFile],
          });
          return;
        }
      }

      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: siteUrl,
        });
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setSharedStatus("copied");
      setTimeout(() => setSharedStatus("idle"), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = siteUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setSharedStatus("copied");
      setTimeout(() => setSharedStatus("idle"), 2000);
    }
  };

  return (
    <>
      <footer className="w-full border-t border-[#C9A86A4D] bg-[#030712] px-4 pt-12 pb-8 text-white sm:px-6 sm:pt-16 lg:px-10 xl:px-16 overflow-hidden">
        <div className="mx-auto w-full">
          <div className="grid grid-cols-1 gap-10 pb-12 sm:gap-12 sm:pb-16 md:grid-cols-12">
            {/* 1️⃣ Brand Section + Computer Solutions Cross-Link */}
            <div className="space-y-4 sm:space-y-5 md:col-span-12 lg:col-span-4">
              <div>
                <h2 className="cabinet flex items-center text-2xl sm:text-3xl font-black uppercase tracking-wider">
                  <span className="text-white">GROW</span>
                  <span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]">
                    TECH
                  </span>
                </h2>
                <p className="text-[10px] font-mono font-semibold tracking-[0.26em] text-[#c9a86a] uppercase mt-1">
                  DIGITAL SOLUTIONS
                </p>
              </div>

              <p className="garet max-w-md lg:max-w-sm text-xs sm:text-sm leading-relaxed font-light text-slate-400">
                At Grow Tech, we empower businesses with innovative technology
                solutions. From software engineering to hardware services, our
                mission is to help clients grow through cutting-edge digital
                experiences.
              </p>

              <div className="pt-1">
                <a
                  href="https://computersolutions.thegrowtech.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#e2c285] hover:text-white bg-[#c9a86a]/10 hover:bg-[#c9a86a]/20 border border-[#c9a86a]/30 px-3.5 py-2 rounded-xl transition-all"
                >
                  <span>
                    Need Laptop Repair or Cyber Services? Visit Grow Tech
                    Computer
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c9a86a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </a>
              </div>
            </div>

            {/* 2️⃣ Quick Links Section */}
            <div className="space-y-4 sm:space-y-5 md:col-span-5 lg:col-span-3">
              <h3 className="cabinet text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#c9a86a]">
                Quick Links
              </h3>

              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5 sm:gap-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="garet inline-block text-xs sm:text-sm text-slate-400 transition-all duration-300 hover:translate-x-1.5 sm:hover:translate-x-2 hover:text-cyan-400"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3️⃣ Social & Digital Info Card */}
            <div className="space-y-4 sm:space-y-5 md:col-span-7 lg:col-span-5">
              <h3 className="cabinet text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#c9a86a]">
                Connect & Share
              </h3>

              {/* Social Icons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-0.5">
                {socialLinks.map(({ name, href, icon: Icon, hover }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={`${socialClass} ${hover}`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>
                ))}
              </div>

              {/* 📱 Digital Info Card (ক্লিক করলে বড় হবে) */}
              <div className="mt-4 flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-[#0d1527]/90 p-3.5 w-full max-w-md">
                <button
                  type="button"
                  onClick={() => setIsCardOpen(true)}
                  title="Tap to enlarge Digital Info Card"
                  className="group relative h-36 w-24 sm:h-40 sm:w-28 shrink-0 overflow-hidden rounded-xl bg-slate-900 shadow-md border border-white/15 cursor-pointer"
                >
                  <Image
                    src={QR_IMAGE_PATH}
                    alt="Grow Tech Digital Info Card"
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 96px, 112px"
                  />
                  <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-md bg-slate-950/80 text-cyan-300 opacity-90 group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="min-w-0 flex-1 space-y-2.5">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-200">
                      Digital Info Card
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                      Tap the card to view all services & scan QR code
                    </p>
                    <p className="truncate font-mono text-[10px] sm:text-[11px] text-cyan-400/90 mt-1">
                      {siteUrl.replace(/^https?:\/\//, "")}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <a
                      href={QR_IMAGE_PATH}
                      download="growtech-digital-info-card.png"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1.5 text-[11px] font-semibold text-cyan-300 transition-all hover:bg-cyan-400/20 active:scale-95 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5 shrink-0" />
                      <span>Save Card</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleShareWithCard}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 active:scale-95 cursor-pointer"
                    >
                      {sharedStatus === "copied" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5 shrink-0" />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="my-5 sm:my-6 h-px w-full bg-slate-800/80" />

          <div className="garet flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-xs sm:text-sm font-light text-slate-500">
            <span>
              © {currentYear}{" "}
              <span className="font-semibold text-white">Grow </span>
              <span className="font-semibold text-cyan-400">Tech</span> Digital
              Solutions. All rights reserved.
            </span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="hover:text-cyan-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-slate-700">•</span>
              <Link
                href="/terms"
                className="hover:text-cyan-400 transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* 🔍 ক্লিক করলে পুরো স্ক্রিনে Digital Info Card বড় হয়ে দেখানোর মডাল */}
      {isCardOpen && (
        <div
          onClick={() => setIsCardOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl border border-slate-700 bg-[#0b1222] p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsCardOpen(false)}
              aria-label="Close Digital Info Card"
              className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 border border-slate-700 text-white hover:bg-cyan-500 hover:text-slate-950 transition cursor-pointer shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-slate-900">
              <Image
                src={QR_IMAGE_PATH}
                alt="Grow Tech Digital Solutions Info Card"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 90vw, 384px"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <a
                href={QR_IMAGE_PATH}
                download="growtech-digital-info-card.png"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition"
              >
                <Download className="h-4 w-4" />
                <span>Save Card</span>
              </a>
              <button
                type="button"
                onClick={handleShareWithCard}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
                <span>Share on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
