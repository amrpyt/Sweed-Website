import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { isSiteLaunched } from "@/lib/site-launch";

export default function robots(): MetadataRoute.Robots {
  if (!isSiteLaunched()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
