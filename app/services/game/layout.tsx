import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "2D & 3D Game Development Services in India | 3D Assets, C# Mechanics & UI",
  description:
    "Custom game development services by Grow Tech Digital Solutions in Kolkata, India. Hire us for low-poly & hard-surface 3D modeling, Unity C# scripting, game UI/HUD design, level design, and 60 FPS optimization.",
  keywords: [
    "Game Development Studio India",
    "Game Developer in Kolkata",
    "3D Game Assets Modeling India",
    "Unity C# Game Programmer Freelance",
    "Game UI HUD Design Services",
    "Low Poly 3D Model Designer",
    "Game FPS Optimization & Bug Fixing",
    "Grow Tech Game Development",
  ],
  alternates: {
    canonical: "/services/game",
  },
  openGraph: {
    title:
      "Game Development, 3D Assets & C# Scripting | Grow Tech Digital Solutions",
    description:
      "Modular 3D assets, game UI, C# gameplay mechanics, and 60 FPS optimization for indie devs and mobile studios.",
    url: "https://digitalsolutions.thegrowtech.in/services/game",
  },
};

export default function GameServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
