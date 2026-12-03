import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Mobile App Portfolio | Android & Cross-Platform Flutter Apps — Grow Tech",
  description:
    "Explore custom Android and cross-platform Flutter mobile apps, cloud-connected business solutions, and utility apps built by Grow Tech Digital Solutions in Madhyamgram, Kolkata.",
  keywords: [
    "Mobile App Portfolio Kolkata",
    "Flutter Android App Showcase India",
    "Custom Mobile App Examples Madhyamgram",
    "Android App Developer Portfolio West Bengal",
    "Grow Tech App Projects",
  ],
  alternates: {
    canonical: "/portfolio/app",
  },
  openGraph: {
    title: "Mobile App Portfolio | Grow Tech Digital Solutions",
    description:
      "Browse our showcase of custom Flutter Android apps, real-time cloud apps, and business mobile platforms.",
    url: "https://digitalsolutions.thegrowtech.in/portfolio/app",
  },
};

export default function AppPortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
