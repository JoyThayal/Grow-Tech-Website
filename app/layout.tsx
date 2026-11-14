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

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grow Tech Digital Solutions | Web, Mobile & Game Development",
  description: "Building modern web applications and solutions.",
  icons: {
    icon: "/images/gt.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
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
          <Suspense fallback={null}>{children}</Suspense>
        </ToastProvider>
        <Footer />

        {/* 📊 Google Analytics 4 */}
        <GoogleAnalytics gaId="G-YMNT3DLTS1" />

        <ScrollToTop />
      </body>
    </html>
  );
}
