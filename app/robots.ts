import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://digitalsolutions.thegrowtech.in";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/auth/", "/profile/", "/booking/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
