import type { Metadata } from "next";
import HeroSection from "./_components/HeroSection";
import ExpertiseSection from "./_components/ExpertiseSection";
import TechStackSection from "./_components/TechStackSection";
import SustainabilitySection from "./_components/SustainabilitySection";
import FaqSection from "../_components/FaqSection";
import ElasticDivider from "@/components/ui/ElasticDivider";

export const metadata: Metadata = {
  title: "Our Digital Services | Web, App, Game & Marketing Solutions",
  description:
    "Explore end-to-end digital services by Grow Tech Digital Solutions in Madhyamgram, Kolkata (700132) — including custom Next.js web development, mobile apps, game development, and digital marketing.",
  keywords: [
    "Grow Tech Services",
    "Web Development Services Kolkata",
    "App Development Company Madhyamgram",
    "Game Development Studio India",
    "Digital Marketing Agency Kolkata 700132",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Digital Services | Grow Tech Digital Solutions",
    description:
      "Custom websites, mobile apps, games, and digital marketing solutions built to scale your business.",
    url: "https://digitalsolutions.thegrowtech.in/services",
  },
};

export default function ServicesPage() {
  return (
    <div>
      <HeroSection />
      <ExpertiseSection />
      <ElasticDivider />
      <TechStackSection />
      <ElasticDivider />
      <SustainabilitySection />
      <ElasticDivider />
      <FaqSection />
    </div>
  );
}
