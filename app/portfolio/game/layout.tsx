import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Game Development Portfolio | 3D Assets, Unity Games & Gameplay Trailers — Grow Tech",
  description:
    "Explore original indie games, 3D game modeling, C# gameplay mechanics, custom UI/HUD, and level designs crafted by Grow Tech Digital Solutions in Kolkata, India.",
  keywords: [
    "Game Development Portfolio India",
    "Indie Game Studio Kolkata",
    "3D Game Modeling Showcase",
    "Unity C# Gameplay Mechanics Portfolio",
    "Grow Tech Game Projects",
  ],
  alternates: {
    canonical: "/portfolio/game",
  },
  openGraph: {
    title: "Game Development Portfolio | Grow Tech Digital Solutions",
    description:
      "Discover our original indie games, 3D models, environment art, and C# gameplay systems built for smooth performance.",
    url: "https://digitalsolutions.thegrowtech.in/portfolio/game",
  },
};

export default function GamePortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
