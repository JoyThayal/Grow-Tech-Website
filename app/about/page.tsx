import type { Metadata } from "next";
import AboutHeroSection from "./_components/AboutHero";
import OurVisionSection from "./_components/OurVisionSection";
import TeamSection from "./_components/TeamSection";
import OurGrowthSection from "./_components/OurGrowthSection";
import DevelopmentLifecycle from "./_components/DevelopmentLifecycle";
import FeaturesSection from "./_components/FeaturesSection";
import CTASection from "./_components/CTASection";
import ElasticDivider from "@/components/ui/ElasticDivider";

export const metadata: Metadata = {
  title:
    "About Us | Meet the Team Behind Grow Tech Digital Solutions in Kolkata",
  description:
    "Learn about Grow Tech Digital Solutions — a passionate team of web developers, mobile app creators, game developers, and digital marketers based in Madhyamgram, Kolkata (700132).",
  keywords: [
    "About Grow Tech Digital Solutions",
    "Grow Tech Team Kolkata",
    "Software Agency in Madhyamgram",
    "Web & App Developers West Bengal",
    "Grow Tech Founders",
    "IT Company Near Barrackpore & Madhyamgram",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Grow Tech Digital Solutions",
    description:
      "Discover our story, vision, development lifecycle, and the team building modern digital products from Madhyamgram, Kolkata.",
    url: "https://digitalsolutions.thegrowtech.in/about",
  },
};

export default function AboutSection() {
  return (
    <main className="w-full overflow-x-hidden">
      <AboutHeroSection />
      <ElasticDivider />
      <OurVisionSection />
      <ElasticDivider />
      <TeamSection />
      <ElasticDivider />
      <OurGrowthSection />
      <ElasticDivider />
      <DevelopmentLifecycle />
      <ElasticDivider />
      <FeaturesSection />
      <CTASection />
    </main>
  );
}
