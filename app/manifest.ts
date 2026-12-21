import type { MetadataRoute } from "next";
import { shortcutName } from "@/lib/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: shortcutName,
    short_name: shortcutName,
    description: "Vivek Nigam’s portfolio and selected work.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    theme_color: "#fcfcfa",
    background_color: "#fcfcfa",
    icons: [
      { src: "/icons/vivek-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/vivek-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/vivek-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
