import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Dev server is reachable over the LAN (e.g. testing from a phone), which
  // Next.js's dev-only cross-origin protection otherwise blocks by default —
  // without this, HMR and Server Action/RSC requests from that origin get
  // silently rejected. No effect on the production build.
  allowedDevOrigins: ["192.168.1.136"],
};

export default withNextIntl(nextConfig);
