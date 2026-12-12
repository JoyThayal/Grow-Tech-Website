import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://digitalsolutions.thegrowtech.in";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/auth/", "/profile/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
