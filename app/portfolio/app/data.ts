export interface AppProject {
  id: string;
  slug: string;
  title: string;
  highlightTitle: string;
  highlightColor: string;
  imageSrc: string;
  iconSrc?: string;
  appCategory?: string;
  appSize?: string;
  downloads?: string;
  version?: string;
  description?: string;
  features: string[];
  screenshots?: string[];
  videoUrl?: string;
  apkUrl?: string;
  category: "own" | "client";
  packageId: "basic-app" | "business-app" | "advanced-app";
  packageName?: string;
  packagePrice?: string;
}

export const completedAppProjects: AppProject[] = [
  {
    id: "c1",
    slug: "advanced-task-manager",
    title: "Advanced",
    highlightTitle: "Task Manager",
    highlightColor:
      "bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent",
    imageSrc: "task-manager.png",
    iconSrc: "task-manager-logo.png", // 👈 স্কোয়ার অ্যাপ লোগো
    appCategory: "Productivity",
    appSize: "12 MB",
    version: "v1.0.0",
    downloads: "250+",
    description:
      "A clean, offline-first productivity app designed to organize daily tasks, long-term goals, and quick notes effortlessly.",
    videoUrl:
      "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1790686267/task-manager.mp4",
    screenshots: [
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788853/1000192626.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788844/1000192624.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788828/1000192625.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788817/1000192627.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788803/1000192623.jpg.jpg",
    ],
    features: [
      "Task Creation & Management",
      "Goals Creation & Tracking",
      "Important Notes Creation",
      "List Creation & Management",
    ],
    apkUrl:
      "https://github.com/JoyThayal/Grow-Tech-Website/releases/download/v1.0.0/task-manager.apk",
    category: "own",
    packageId: "basic-app",
    packageName: "Basic App / MVP",
    packagePrice: "₹8,000 – ₹15,000",
  },
  {
    id: "c2",
    slug: "vayun",
    title: "Weather Forecast App",
    highlightTitle: "Vayun",
    highlightColor:
      "bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]",
    imageSrc: "vayun_thumbnail.png",
    iconSrc: "vayun-logo.png", // 👈 স্কোয়ার অ্যাপ লোগো
    appCategory: "Weather",
    appSize: "15 MB",
    version: "v1.0.0",
    downloads: "250+",
    description:
      "Real-time hyperlocal weather forecasting app with instant location search, saved cities, and clean visual indicators.",
    videoUrl:
      "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1791791623/WhatsApp_Video_2026-10-07_at_9.39.20_AM.mp4",
    screenshots: [
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788891/IMG_20261127_193905.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788923/IMG_20261127_193923.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788936/IMG_20261127_193944.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788947/IMG_20261127_193959.jpg.jpg",
    ],
    features: [
      "Easy location searching & getting correct weather information",
      "User can save location data locally",
      "Available screen refreshing for instant information",
      "Default location setup availability",
    ],
    apkUrl:
      "https://github.com/JoyThayal/Grow-Tech-Website/releases/download/v1.0.0/vayun.apk",
    category: "own",
    packageId: "basic-app",
    packageName: "Basic App / MVP",
    packagePrice: "₹8,000 – ₹15,000",
  },
  {
    id: "c3",
    slug: "roy-biryani",
    title: "Food Delivery & Catering",
    highlightTitle: "Roy Biryani",
    highlightColor:
      "bg-gradient-to-r from-red-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(244,63,94,0.3)]",
    imageSrc: "roy-biryani.png",
    iconSrc: "roy-biryani-logo.png", // 👈 স্কোয়ার অ্যাপ লোগো
    appCategory: "Food & Drink",
    appSize: "22 MB",
    version: "v1.0.0",
    downloads: "250+",
    description:
      "Complete restaurant ordering and bulk catering booking app with live order status tracking and custom menu management.",
    videoUrl:
      "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1792166887/WhatsApp_Video_2026-10-16_at_9.12.38_PM.mp4",
    screenshots: [
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788724/IMG_20261127_192938.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788690/IMG_20261127_192926.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788732/IMG_20261127_192952.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795788658/IMG_20261127_193029.jpg.jpg",
    ],
    features: [
      "Smooth Online Biryani & Side Dishes Ordering",
      "Special Occasions Catering Services Booking",
      "Interactive Menu with Chicken, Mutton & Chaps",
      "Real-time Order Status & On-Time Delivery Tracking",
    ],
    apkUrl:
      "https://github.com/JoyThayal/Grow-Tech-Website/releases/download/v1.0.0/roy-biryani.apk",
    category: "client",
    packageId: "business-app",
    packageName: "Business & Cloud",
    packagePrice: "₹15,000 – ₹30,000",
  },
  {
    id: "c4",
    slug: "anantya-vanik",
    title: "Seller & Store Manager",
    highlightTitle: "Anantya Vanik",
    highlightColor:
      "bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(249,115,22,0.3)]",
    imageSrc: "anantya-vanik.png",
    iconSrc: "anantya-vanik-logo.png",
    appCategory: "Business",
    appSize: "24 MB",
    version: "v1.0.0",
    downloads: "250+",
    description:
      "Complete seller and store management platform to track daily revenue, manage product inventory, process live customer orders, and monitor store ratings.",
    videoUrl:
      "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1795790538/1127_1.mp4",
    screenshots: [
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795790573/Screenshot_2026-11-27-19-47-00-33_406cad2f56d0b2200e6c3e36e8952219.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795790587/Screenshot_2026-11-27-19-45-09-08_406cad2f56d0b2200e6c3e36e8952219.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795790554/Screenshot_2026-11-27-19-45-52-15_406cad2f56d0b2200e6c3e36e8952219.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795790612/Screenshot_2026-11-27-19-46-36-35_406cad2f56d0b2200e6c3e36e8952219.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795790550/Screenshot_2026-11-27-19-44-03-49_406cad2f56d0b2200e6c3e36e8952219.jpg.jpg",
    ],
    features: [
      "Google & Email Seller Authentication",
      "Real-time Revenue Analytics & Daily Sales Graph",
      "Easy Product & Stock Inventory Management",
      "Live Order Tracking (Confirm, Pack & Deliver)",
      "Customer Reviews & Store Rating Insights",
      "Built-in Seller FAQs & Direct Customer Support",
    ],
    apkUrl:
      "https://github.com/JoyThayal/Grow-Tech-Website/releases/download/v1.0.0/Anantya-vanik.apk",
    category: "own",
    packageId: "advanced-app",
    packageName: "Advanced Platform",
    packagePrice: "₹30,000 – ₹60,000+",
  },
  {
    id: "c5",
    slug: "anantya-mart",
    title: "Online Shopping & Delivery",
    highlightTitle: "Anantya Mart",
    highlightColor:
      "bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(249,115,22,0.3)]",
    imageSrc: "anantya-mart.png",
    iconSrc: "anantya-mart-logo.png",
    appCategory: "Shopping",
    appSize: "26 MB",
    version: "v1.0.0",
    downloads: "250+",
    description:
      "Full-featured e-commerce shopping platform with category browsing, smart search, map-based address selection, cart & checkout, Cash on Delivery, and live step-by-step order tracking.",
    videoUrl:
      "https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1795791569/1127_1_1.mp4",
    screenshots: [
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795791607/IMG_20261127_200737.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795791577/IMG_20261127_200809.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795791576/IMG_20261127_200826.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795791575/IMG_20261127_200845.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795791615/IMG_20261127_200916.jpg.jpg",
      "https://res.cloudinary.com/inwomltf/image/upload/q_auto,f_auto/v1795791574/IMG_20261127_200901.jpg.jpg",
    ],
    features: [
      "Category-wise Browsing & Instant Product Search",
      "Wishlist / Favorites & Cart Management",
      "Interactive Map Pin & Multi-Address Delivery Setup",
      "Seamless Checkout with Cash on Delivery (COD)",
      "Real-time Step-by-Step Order Tracking (Placed to Delivered)",
      "Built-in FAQs, Notifications & Direct Customer Support",
    ],
    apkUrl:
      "https://github.com/JoyThayal/Grow-Tech-Website/releases/download/v1.0.0/Anantya-Mart.apk",
    category: "own",
    packageId: "advanced-app",
    packageName: "Advanced Platform",
    packagePrice: "₹30,000 – ₹60,000+",
  },
];
