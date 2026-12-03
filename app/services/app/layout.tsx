import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Mobile App Development Packages in Kolkata & Madhyamgram | Flutter Android Apps",
  description:
    "Custom Flutter mobile app development packages by Grow Tech Digital Solutions in Madhyamgram, Kolkata (700132). Build fast MVP apps, Firebase/Supabase cloud apps, and multi-role business platforms.",
  keywords: [
    "Mobile App Development Kolkata",
    "Android App Developer Madhyamgram",
    "Flutter App Development Agency India",
    "Custom App Development Cost Kolkata 700132",
    "Business Mobile App Maker West Bengal",
    "Firebase Supabase App Developer",
    "Grow Tech App Development Studio",
  ],
  alternates: {
    canonical: "/services/app",
  },
  openGraph: {
    title:
      "Mobile App Development Packages & Pricing | Grow Tech Digital Solutions",
    description:
      "Native-performance Flutter Android & cross-platform mobile apps built in Madhyamgram, Kolkata with flexible packages.",
    url: "https://digitalsolutions.thegrowtech.in/services/app",
  },
};

export default function AppServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
