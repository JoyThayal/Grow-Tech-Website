import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Web Development Packages & Pricing in Kolkata, Madhyamgram",
  description:
    "Affordable, high-speed Next.js & React website development packages in Madhyamgram, Kolkata (700132). Get 1-page business websites, multi-page corporate sites, custom web portals, and website redesigns.",
  keywords: [
    "Web Development Packages Kolkata",
    "Website Design Cost in Madhyamgram",
    "Affordable Web Developer Kolkata 700132",
    "Next.js Website Development India",
    "Business Website Maker Near Me",
    "Custom Web App Development Kolkata",
    "Website Redesign Services West Bengal",
    "Grow Tech Web Development",
  ],
  alternates: {
    canonical: "/services/web",
  },
  openGraph: {
    title: "Web Development Packages & Pricing | Grow Tech Digital Solutions",
    description:
      "Launch a fast, SEO-ready business website or custom web app in Madhyamgram, Kolkata with transparent packages.",
    url: "https://digitalsolutions.thegrowtech.in/services/web",
  },
};

export default function WebServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
