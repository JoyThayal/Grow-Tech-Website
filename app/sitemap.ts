import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://digitalsolutions.thegrowtech.in";
  const lastModified = new Date();

  const routes = [
    "",
    "/about",
    "/services",
    "/services/web",
    "/services/app",
    "/services/game",
    "/services/marketing",
    "/portfolio",
    "/portfolio/web",
    "/portfolio/app",
    "/portfolio/game",
    "/portfolio/marketing",
    "/booking",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.8,
  }));
}
