import type { Metadata } from "next";
import CreativeUniverseSection from "./_components/CreativeUniverseSection";
import TechnologiesMasterSection from "./_components/TechnologiesMasterSection";
import GrowthRealTimeSection from "./_components/GrowthRealTimeSection";
import MeetVisionariesSection from "./_components/MeetVisionariesSection";

export const metadata: Metadata = {
  title:
    "Our Portfolio | Web, Mobile App, Game & Marketing Projects — Grow Tech",
  description:
    "Explore real-world websites, Flutter mobile apps, indie games, and digital marketing campaigns built by Grow Tech Digital Solutions in Madhyamgram, Kolkata.",
  keywords: [
    "Grow Tech Portfolio",
    "Web Development Projects Kolkata",
    "Flutter Mobile App Showcase India",
    "Indie Game Portfolio West Bengal",
    "Digital Marketing Case Studies Madhyamgram",
    "Best Software Agency Portfolio Kolkata",
  ],
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Our Portfolio | Grow Tech Digital Solutions",
    description:
      "Discover our live websites, mobile applications, games, and creative marketing campaigns built with modern technology.",
    url: "https://digitalsolutions.thegrowtech.in/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <main>
      <CreativeUniverseSection />
      <TechnologiesMasterSection />
      <GrowthRealTimeSection />
      <MeetVisionariesSection />
    </main>
  );
}
