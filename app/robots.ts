import type { MetadataRoute } from "next";
import { aiCrawlers } from "@/lib/crawlers";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: aiCrawlers, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: "https://viveknigam.co.in/sitemap.xml",
  };
}
