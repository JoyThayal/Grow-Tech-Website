"use client";

import { useState, useSyncExternalStore } from "react";
import { Cookie, ShieldCheck, X } from "lucide-react";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("gt-cookie-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("gt-cookie-consent-change", callback);
  };
}

function getConsentSnapshot(): string | null {
  return localStorage.getItem("gt_cookie_consent");
}

function getServerConsentSnapshot(): string | null {
  return "pending"; // সার্ভার রেন্ডারের সময় লুকিয়ে রাখবে যাতে হাইড্রেশন এরর না হয়
}

export default function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [dismissed, setDismissed] = useState(false);

  // আগে থেকেই Accept/Decline করা থাকলে বা সেশনে বন্ধ করলে ব্যানার দেখাবে না
  if (consent !== null || dismissed) {
    return null;
  }

  const handleChoice = (choice: "accepted" | "rejected") => {
    localStorage.setItem("gt_cookie_consent", choice);
    window.dispatchEvent(new Event("gt-cookie-consent-change"));
    setDismissed(true);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:max-w-md bg-neutral-950/95 backdrop-blur-md text-white border border-neutral-800 p-4 sm:p-5 rounded-xl shadow-2xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider font-semibold">
          <Cookie className="h-4 w-4 shrink-0" />
          <span>Cookie & Privacy Notice</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close cookie notice"
          className="text-neutral-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="text-xs text-neutral-300 leading-relaxed mt-2">
        We use essential cookies and analytics tools to improve your browsing
        experience and measure site performance. You can choose to accept or
        decline optional tracking cookies.
      </p>

      <div className="flex items-center gap-2.5 mt-4">
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold text-xs rounded-md transition-colors cursor-pointer"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Accept All</span>
        </button>
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          className="flex-1 py-2 px-3.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-700 font-medium text-xs rounded-md transition-colors cursor-pointer"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
