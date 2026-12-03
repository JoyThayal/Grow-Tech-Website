import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing & Social Media Agency in Madhyamgram, Kolkata",
  description:
    "Result-driven digital marketing, social media management, Instagram Reels editing, poster design, and targeted Facebook/Meta Ads in Madhyamgram, Kolkata (700132). Grow your local business with Grow Tech Digital Solutions.",
  keywords: [
    "Digital Marketing Agency Madhyamgram",
    "Social Media Marketing Kolkata 700132",
    "Facebook Instagram Ads Agency Near Me",
    "Local Business Promotion West Bengal",
    "Reels Video Editing Services Kolkata",
    "Social Media Poster Design Packages",
    "Affordable Digital Marketing Kolkata",
    "Grow Tech Digital Marketing",
  ],
  alternates: {
    canonical: "/services/marketing",
  },
  openGraph: {
    title:
      "Digital Marketing, Reels & Meta Ads Packages | Grow Tech Digital Solutions",
    description:
      "Monthly social media management, viral Reels, custom graphics, and targeted local Meta Ads in Madhyamgram, Kolkata.",
    url: "https://digitalsolutions.thegrowtech.in/services/marketing",
  },
};

export default function MarketingServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
