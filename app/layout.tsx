import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import TopGradientLoader from "@/components/ui/TopGradientLoader";
import { ToastProvider } from "@/components/ui/Toast";
import { Suspense } from "react";
import GlobalClickSpark from "@/components/ui/GlobalClickSpark";
import ScrollToTop from "@/components/common/ScrollToTop";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import CookieBanner from "@/components/CookieBanner";
import TrackingScripts from "@/components/TrackingScripts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digitalsolutions.thegrowtech.in"),
  title: {
    default:
      "Grow Tech Digital Solutions | Web, App, Game Development & Digital Marketing",
    template: "%s | Grow Tech Digital Solutions",
  },
  description:
    "Grow Tech Digital Solutions is a modern software and digital agency in Madhyamgram, Kolkata (700132). We build custom Next.js websites, mobile apps, games, and result-driven digital marketing solutions.",
  keywords: [
    "Grow Tech Digital Solutions",
    "Grow Tech",
    "Web Development Agency Madhyamgram",
    "Web Developer in Kolkata 700132",
    "Website Design Madhyamgram Barrackpore",
    "Mobile App Development Kolkata",
    "Game Development Studio India",
    "Digital Marketing Agency Madhyamgram",
    "Next.js Web Development",
    "Custom Software Solutions Kolkata",
  ],
  authors: [
    { name: "Grow Tech", url: "https://digitalsolutions.thegrowtech.in" },
  ],
  creator: "Grow Tech",
  publisher: "Grow Tech Digital Solutions",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://digitalsolutions.thegrowtech.in",
    siteName: "Grow Tech Digital Solutions",
    title:
      "Grow Tech Digital Solutions | Web, App, Game Development & Marketing",
    description:
      "Transforming businesses with high-performance websites, mobile apps, games, and digital marketing from Madhyamgram, Kolkata.",
    images: [
      {
        url: "/images/gt-icon.png",
        width: 800,
        height: 600,
        alt: "Grow Tech Digital Solutions Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grow Tech Digital Solutions | Web, App & Game Development",
    description:
      "Custom websites, mobile apps, games, and digital marketing solutions by Grow Tech in Madhyamgram, Kolkata.",
    images: ["/images/gt-icon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/gt-icon.png",
    apple: "/images/gt-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Grow Tech Digital Solutions",
    alternateName: "Grow Tech",
    url: "https://digitalsolutions.thegrowtech.in",
    logo: "https://digitalsolutions.thegrowtech.in/images/gt-icon.png",
    image: "https://digitalsolutions.thegrowtech.in/images/gt-icon.png",
    description:
      "Full-service web development, mobile app development, game development, and digital marketing agency located in Netaji Nagar, Katakhal, Madhyamgram, Kolkata.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Netaji Nagar, Katakhal, Madhyamgram",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700132",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Madhyamgram" },
      { "@type": "City", name: "Kolkata" },
      { "@type": "City", name: "Barrackpore" },
      { "@type": "City", name: "Barasat" },
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: [
      "Web Development",
      "Next.js",
      "React",
      "Mobile App Development",
      "Game Development",
      "Digital Marketing",
      "SEO Optimization",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* 🔍 Google Structured Data (JSON-LD Schema) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <GlobalClickSpark
          sparkColors={["#00e5ff", "#67e8f9", "#e0f2fe", "#93c5fd"]}
          sparkCount={8}
          sparkRadius={20}
          sparkSize={8}
          duration={400}
        />
        <TopGradientLoader />
        <Navbar />
        <ToastProvider>
          <main className="flex-1 min-h-screen">
            <Suspense fallback={<div className="min-h-screen bg-[#08101f]" />}>
              {children}
            </Suspense>
          </main>
        </ToastProvider>
        <Footer />

        {/* 🍪 Consent-based Google Analytics, Meta Pixel & Clarity */}
        <TrackingScripts />

        {/* ⚡ Cookie-less Custom Grow Tech Analytics */}
        <Suspense fallback={null}>
          <AnalyticsTracker site="digital-solutions" />
        </Suspense>

        <ScrollToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
