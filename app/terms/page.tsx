import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Grow Tech Digital Solutions",
  description:
    "Read the Terms and Conditions governing the use of Grow Tech Digital Solutions website, client bookings, project milestones, and digital deliverables.",
};

export default function TermsAndConditionsPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#c9a86a]/30 bg-[#c9a86a]/10 text-[#e2c285] text-xs font-mono uppercase tracking-wider mb-4">
            <FileText className="w-4 h-4" />
            <span>Service Agreement</span>
          </div>

          <h1 className="cabinet text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-mono text-[#c9a86a]">
            Last Updated: December 2026 • Grow Tech Digital Solutions
          </p>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Welcome to{" "}
            <strong className="text-white">Grow Tech Digital Solutions</strong>.
            By accessing our website (
            <span className="text-cyan-400 font-mono text-xs sm:text-sm">
              digitalsolutions.thegrowtech.in
            </span>
            ), creating an account, downloading demo applications, or booking a
            service with us, you agree to comply with and be bound by the
            following Terms &amp; Conditions.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-6 rounded-3xl border border-[#1c2d66]/80 bg-[#091024]/70 p-6 sm:p-10 text-sm sm:text-base leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              1. Scope of Services
            </h2>
            <p className="text-slate-300">
              Grow Tech Digital Solutions provides custom Web Development,
              Mobile Application Development, 2D/3D Game Development, and
              Digital Marketing services. Specific deliverables, timelines, and
              pricing for any project are finalized mutually in writing prior to
              project initiation.
            </p>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              2. Project Bookings, Payments &amp; Third-Party Costs
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong className="text-white">Booking Confirmation:</strong>{" "}
                Submitting a booking form initiates a project consultation and
                does not constitute a binding contract until project scope and
                advance payment are agreed upon.
              </li>
              <li>
                <strong className="text-white">Milestone Payments:</strong>{" "}
                Custom development projects typically require an upfront advance
                to commence design and architecture, with remaining payments
                tied to agreed delivery milestones.
              </li>
              <li>
                <strong className="text-white">External Costs:</strong> Unless
                explicitly included in a written package, third-party expenses
                such as custom domain names, paid cloud hosting, app store
                developer accounts, or Meta/Google ad spend are billed
                separately.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              3. Intellectual Property &amp; Portfolio Rights
            </h2>
            <p className="text-slate-300">
              Upon full and final payment for a custom project, ownership rights
              to the final client-specific deliverables transfer to the client.
              Grow Tech Digital Solutions retains the right to showcase
              completed work, non-confidential screenshots, or live demo links
              in our official portfolio unless a prior Non-Disclosure Agreement
              (NDA) is signed.
            </p>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              4. User Accounts, Reviews &amp; Demo APKs
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                You are responsible for maintaining the confidentiality of your
                login credentials and for all activity under your account.
              </li>
              <li>
                Reviews and ratings posted on our portfolio must be genuine and
                respectful. We reserve the right to remove spam, offensive, or
                misleading content.
              </li>
              <li>
                Android APK files and web demos showcased in our portfolio are
                provided for demonstration and testing purposes only.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              5. Revisions, Cancellations &amp; Refunds
            </h2>
            <p className="text-slate-300">
              Each service package includes a defined number of design/feature
              revisions. Additional major changes outside the agreed scope may
              incur extra charges. Because custom software and design work
              involve dedicated engineering hours, advance payments are
              non-refundable once development work has commenced.
            </p>
          </section>

          <section className="space-y-2.5 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              6. Governing Law &amp; Jurisdiction
            </h2>
            <p className="text-slate-300">
              These Terms &amp; Conditions are governed by and construed in
              accordance with the laws of India. Any disputes arising out of or
              related to our services shall be subject to the exclusive
              jurisdiction of the courts in Kolkata / North 24 Parganas, West
              Bengal, India.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="cabinet text-lg sm:text-xl font-bold text-white">
              7. Contact Information
            </h2>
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
