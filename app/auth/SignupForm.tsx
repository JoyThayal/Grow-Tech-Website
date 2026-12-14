"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!agreedToTerms) {
      setTermsError(true);
      return;
    }
    setTermsError(false);

    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (error) throw error;

      setSuccessMessage(
        "Account created! Please check your email to verify your account.",
      );
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMessage(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMessage && (
        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs leading-tight">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs leading-tight">
          {successMessage}
        </div>
      )}

      {/* Name Input */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Full name
        </label>
        <div className="relative">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Joy Thayal"
            className="w-full text-sm text-slate-100 bg-[#132247]/60 border border-[#273e7d] rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-slate-400/60"
          />
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-300/60" />
        </div>
      </div>

      {/* Email Input */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Email address
        </label>
        <div className="relative">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@growtech.com"
            className="w-full text-sm text-slate-100 bg-[#132247]/60 border border-[#273e7d] rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-slate-400/60"
          />
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-300/60" />
        </div>
      </div>

      {/* Password Input */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Create password
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="w-full text-sm text-slate-100 bg-[#132247]/60 border border-[#273e7d] rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-slate-400/60"
          />
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-300/60" />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* ✅ Terms & Conditions + Privacy Policy Checkbox */}
      <div
        className={`p-3 rounded-xl border transition-colors ${
          termsError
            ? "bg-rose-950/30 border-rose-500/60"
            : "bg-[#132247]/40 border-[#273e7d]/80"
        }`}
      >
        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => {
              setAgreedToTerms(e.target.checked);
              if (e.target.checked) setTermsError(false);
            }}
            className="mt-0.5 w-3.5 h-3.5 rounded border-[#273e7d] bg-[#0a1128] accent-cyan-400 cursor-pointer shrink-0"
          />
          <span className="text-[11px] text-slate-300 leading-relaxed">
            I agree to the{" "}
            <a
              href="/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-400 hover:underline underline-offset-2"
            >
              Terms &amp; Conditions
            </a>{" "}
            and{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-400 hover:underline underline-offset-2"
            >
              Privacy Policy
            </a>{" "}
            of Grow Tech Digital Solutions.
          </span>
        </label>

        {termsError && (
          <p className="text-[10.5px] font-mono text-rose-400 mt-1.5 pl-6 flex items-center gap-1">
            <AlertCircle className="w-3 h-3 shrink-0" />
            <span>
              Please accept the Terms &amp; Conditions and Privacy Policy to
              create an account.
            </span>
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm transition-all duration-200 disabled:opacity-50 cursor-pointer shadow-[0_0_20px_rgba(0,229,255,0.25)] active:scale-[0.99]"
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <span>Create account</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </>
        )}
      </button>
    </form>
  );
}
