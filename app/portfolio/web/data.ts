export interface WebProject {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  videoUrl?: string;
  techStack: string[];
  liveUrl: string;
  source: "own" | "client" | "demo";
  packageId:
    | "single-page"
    | "multi-page"
    | "dynamic-portal"
    | "redesign-upgrade";
  packageName: string;
  category: "business-site" | "web-tool"; // ✅ নতুন ক্যাটাগরি ফিল্ড
}

export const webProjectsData: WebProject[] = [
  {
    id: "01",
    title: "Lazarev Web Agency",
    description:
      "High-converting, precision-focused UI reproduction for modern AI & ML design agencies.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1790690811/lazarev-website.png",
    techStack: ["NEXT.JS 15", "TAILWIND CSS", "FRAMER MOTION"],
    liveUrl: "https://lazarev-website-gt.netlify.app/",
    source: "demo",
    packageId: "single-page",
    packageName: "Single Page",
    category: "business-site",
  },
  {
    id: "02",
    title: "Gym Website",
    description:
      "Dynamic and modern fitness platform featuring interactive client reviews, articles, and training plans.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1790690588/gym-website.png",
    techStack: ["TYPESCRIPT", "TAILWIND", "NEXT.JS"],
    liveUrl: "https://gym-power-website.vercel.app/",
    source: "demo",
    packageId: "single-page",
    packageName: "Single Page",
    category: "business-site",
  },
  {
    id: "03",
    title: "Restaurant Website",
    description:
      "Elegant culinary experience showcase with interactive menus, online reservations, and brand story.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1790690797/restaurant-website.png",
    techStack: ["TYPESCRIPT", "TAILWIND", "NEXT.JS"],
    liveUrl: "https://bhojraj-restaurant.vercel.app/",
    source: "demo",
    packageId: "single-page",
    packageName: "Single Page",
    category: "business-site",
  },
  {
    id: "04",
    title: "Let's ABC Website",
    description:
      "A UK based Production Company crafted with clean typography and dark aesthetics.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1790690818/lets-abc.png",
    techStack: ["NEXT.JS", "TYPESCRIPT", "THREE.JS"],
    liveUrl: "https://lets-abc.vercel.app/",
    source: "demo",
    packageId: "single-page",
    packageName: "Single Page",
    category: "business-site",
  },
  {
    id: "05",
    title: "Netpro IT Systems",
    description:
      "Robust, enterprise-grade web architecture designed for hardware and network infrastructure security.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1790690812/netpro-it-website.png",
    techStack: ["REACT", "NODE.JS", "TAILWIND"],
    liveUrl: "https://netpro-it.netlify.app/",
    source: "demo",
    packageId: "multi-page",
    packageName: "Multi Page",
    category: "business-site",
  },
  {
    id: "06",
    title: "Infinity Maths Academy",
    description:
      "Interactive and modern educational platform designed for seamless online learning.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1790690804/infinity-maths-academy.png",
    techStack: ["REACT", "TAILWIND", "NEXT.JS"],
    liveUrl: "https://infinity-maths-academy.netlify.app/",
    source: "demo",
    packageId: "single-page",
    packageName: "Single Page",
    category: "business-site",
  },
  {
    id: "07",
    title: "SutraNet — Smart CV & Biodata Builder",
    description:
      "Modern, customizable resume and marriage biodata generator featuring live preview, clean templates, and instant print/PDF export.",
    imageSrc:
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795794882/99a14a27-3ef0-4874-a7af-1a54fdeab8a3.png",
    techStack: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "SUPABASE"],
    liveUrl: "https://sutra-net.vercel.app/",
    source: "own",
    packageId: "dynamic-portal",
    packageName: "Dynamic Portal",
    category: "web-tool",
  },
  {
    id: "08",
    title: "Grow Tech Computer Services",
    description:
      "Comprehensive hardware, software diagnostic, and repair service platform with direct client inquiry.",
    imageSrc: "/web-images/growtech-computer.png",
    videoUrl:
      "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1792647900/GrowTech_Computer.mp4",
    techStack: ["NEXT.JS", "TAILWIND CSS", "FRAMER MOTION"],
    liveUrl: "https://growtech-computer.vercel.app/",
    source: "own",
    packageId: "dynamic-portal",
    packageName: "Dynamic Portal",
    category: "business-site",
  },
];
