import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "KEY",
    description: "Keep Everything Yours — step-by-step guides to escape Big Tech surveillance.",
    start_url: "/en",
    display: "standalone",
    // Matches --background in globals.css (light: #ffffff, dark: #0a0a0a) —
    // was previously a mismatched blue-tinted slate.
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
