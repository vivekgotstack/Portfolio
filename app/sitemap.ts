import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://viveknigam.co.in";
  return ["/", "/work"].map((path) => ({
    url: new URL(path, base).href,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.9,
  }));
}
