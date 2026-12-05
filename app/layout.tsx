import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Image from "next/image";
import TopGradientLoader from "@/components/ui/TopGradientLoader";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ToastProvider } from "@/components/ui/Toast";
import { Suspense } from "react";
import GlobalClickSpark from "@/components/ui/GlobalClickSpark";
import ScrollToTop from "@/components/common/ScrollToTop";
import AnalyticsTracker from "@/components/AnalyticsTracker";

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

        {/* Meta Pixel */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1068834595843761');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <Image
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1068834595843761&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {/* 🎥 Microsoft Clarity Tracking */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yf3pe5gano");
          `}
        </Script>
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

        {/* 📊 Google Analytics 4 */}
        <GoogleAnalytics gaId="G-YMNT3DLTS1" />

        <Suspense fallback={null}>
          <AnalyticsTracker site="digital-solutions" />
        </Suspense>

        <ScrollToTop />
      </body>
    </html>
  );
}
