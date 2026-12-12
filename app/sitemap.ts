import { MetadataRoute } from "next";
import { completedAppProjects } from "./portfolio/app/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://digitalsolutions.thegrowtech.in";
  const lastModified = new Date();

  const staticRoutes = [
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
    "/privacy-policy",
    "/terms",
  ];

  const legalRoutes = new Set(["/privacy-policy", "/terms"]);

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency:
      route === "" ? "weekly" : legalRoutes.has(route) ? "yearly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/services")
          ? 0.9
          : legalRoutes.has(route)
            ? 0.5
            : 0.8,
  }));

  const dynamicAppEntries: MetadataRoute.Sitemap = completedAppProjects.map(
    (app) => ({
      url: `${baseUrl}/portfolio/app/${app.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    }),
  );

  return [...staticEntries, ...dynamicAppEntries];
}
