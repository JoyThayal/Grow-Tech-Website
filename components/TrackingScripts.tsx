"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("gt-cookie-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("gt-cookie-consent-change", callback);
  };
}

function getConsentSnapshot(): boolean {
  return localStorage.getItem("gt_cookie_consent") === "accepted";
}

function getServerConsentSnapshot(): boolean {
  return false;
}

export default function TrackingScripts() {
  const hasConsented = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );

  // ভিজিটর Accept All না চাপা পর্যন্ত কোনো থার্ড-পার্টি কুকি লোড হবে না
  if (!hasConsented) {
    return null;
  }

  return (
    <>
      {/* 📊 Google Analytics 4 */}
      <GoogleAnalytics gaId="G-YMNT3DLTS1" />

      {/* 📘 Meta Pixel */}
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
    </>
  );
}
