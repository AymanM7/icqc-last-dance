import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "icqcmasjid.org" },
      { hostname: "media.madinaapps.com" },
      { hostname: "abuic.madinasites.com" },
      { hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
