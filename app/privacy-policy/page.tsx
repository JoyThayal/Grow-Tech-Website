import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Grow Tech Digital Solutions",
  description:
    "Learn how Grow Tech Digital Solutions collects, uses, and protects your personal information across our web, app, game development, and digital marketing services.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#060b19] text-slate-300 pt-10 pb-20 px-4 sm:px-6 lg:px-12 selection:bg-cyan-400 selection:text-slate-950">
      <div className="mx-auto max-w-7xl">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Header Card */}
        <div className="rounded-3xl border border-[#1c2d66] bg-[#0b132b]/80 p-6 sm:p-10 backdrop-blur-xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Legal &amp; Data Protection</span>
          </div>

          <h1 className="cabinet text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-mono text-[#c9a86a]">
            Effective Date: December 2026 • Grow Tech Digital Solutions
          </p>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            At{" "}
            <strong className="text-white">Grow Tech Digital Solutions</strong>{" "}
            (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;),
            accessible from{" "}
            <span className="text-cyan-400 font-mono text-xs sm:text-sm">
              digitalsolutions.thegrowtech.in
            </span>
            , we respect your privacy and are committed to safeguarding your
            personal data in accordance with applicable Indian data protection
            laws, including the Digital Personal Data Protection Act, 2023.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 rounded-3xl border border-[#1c2d66]/80 bg-[#091024]/70 p-6 sm:p-10 text-sm sm:text-base leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              1. Information We Collect
            </h2>
            <p className="text-slate-300">
              When you browse our website, create an account, book a service, or
              interact with our portfolio, we may collect the following types of
              information:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">
                  Account &amp; Profile Data:
                </strong>{" "}
                Name, email address, and profile avatar when you sign up or log
                in via email or third-party OAuth providers.
              </li>
              <li>
                <strong className="text-white">
                  Booking &amp; Inquiry Details:
                </strong>{" "}
                Full name, phone/WhatsApp number, email address, company name,
                selected service package, and project requirements submitted
                through our booking or contact forms.
              </li>
              <li>
                <strong className="text-white">User Interactions:</strong>{" "}
                Ratings, reviews, likes, and order history linked to your user
                profile.
              </li>
              <li>
                <strong className="text-white">
                  Analytics &amp; Technical Data:
                </strong>{" "}
                Non-identifying usage data such as approximate city/region,
                device type, browser, referral source, and pages visited to help
                us improve website performance.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                To respond to your project inquiries, prepare accurate quotes,
                and deliver Web, Mobile App, Game Development, and Digital
                Marketing services.
              </li>
              <li>
                To manage your user account, display your project orders, and
                publish verified reviews on our portfolio.
              </li>
              <li>
                To send booking confirmations and important service updates via
                email or WhatsApp.
              </li>
              <li>
                To monitor site traffic, diagnose technical issues, and enhance
                user experience.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              3. Cookies &amp; Tracking Technologies
            </h2>
            <p className="text-slate-300">
              We use essential session cookies to keep you signed in and
              optional analytics scripts (subject to your preference on our
              Cookie Banner) to understand visitor traffic. You can manage or
              decline non-essential cookies at any time through your browser
              settings or our cookie consent prompt.
            </p>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              4. Third-Party Services &amp; Data Storage
            </h2>
            <p className="text-slate-300">
              We do not sell, rent, or trade your personal information to third
              parties. To operate our platform reliably, we use trusted service
              providers that process data securely:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">Supabase:</strong> Secure cloud
                database storage and user authentication.
              </li>
              <li>
                <strong className="text-white">Resend:</strong> Transactional
                email notifications for service bookings and inquiries.
              </li>
              <li>
                <strong className="text-white">Vercel &amp; Cloudinary:</strong>{" "}
                Website hosting, edge delivery, and media optimization.
              </li>
              <li>
                <strong className="text-white">
                  YouTube &amp; GitHub APIs:
                </strong>{" "}
                Displaying video showcases and official application release
                details.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              5. Your Rights &amp; Data Control
            </h2>
            <p className="text-slate-300">
              You have the right to access, update, or request deletion of your
              personal profile data, booking records, or submitted reviews. You
              can update your display name directly from your{" "}
              <Link href="/profile" className="text-cyan-400 hover:underline">
                Profile Dashboard
              </Link>{" "}
              or email us to request complete account removal.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              6. Contact Us
            </h2>
            <p className="text-slate-300">
              If you have any questions regarding this Privacy Policy or how
              your data is handled, please reach out to us:
            </p>
            <div className="rounded-2xl border border-[#1c2d66] bg-[#0c1533]/80 p-4 space-y-2 text-xs sm:text-sm">
              <p className="font-bold text-white">
                Grow Tech Digital Solutions
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  Netaji Nagar, Katakhal, Madhyamgram, Kolkata - 700132, West
                  Bengal, India
                </span>
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href="mailto:support@thegrowtech.in"
                  className="text-cyan-400 hover:underline"
                >
                  support@thegrowtech.in
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
