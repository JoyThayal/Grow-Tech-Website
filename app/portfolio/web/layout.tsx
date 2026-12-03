import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Web Development Portfolio | Live Websites & Custom Web Apps — Grow Tech",
  description:
    "Explore live business websites, Next.js web applications, custom portals, and utility tools built by Grow Tech Digital Solutions in Madhyamgram, Kolkata.",
  keywords: [
    "Web Development Portfolio Kolkata",
    "Next.js Website Projects India",
    "Business Website Examples Madhyamgram",
    "Custom Web App Showcase Grow Tech",
    "Frontend & Full Stack Developer Portfolio West Bengal",
  ],
  alternates: {
    canonical: "/portfolio/web",
  },
  openGraph: {
    title: "Web Development Portfolio | Grow Tech Digital Solutions",
    description:
      "Browse our collection of live business websites, full-stack web apps, and custom web portals built with Next.js & React.",
    url: "https://digitalsolutions.thegrowtech.in/portfolio/web",
  },
};

export default function WebPortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
