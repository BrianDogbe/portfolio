import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // The contact panel's background photo comes from Unsplash.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1559842135-8d5e4214ae77" }],
  },
};

export default nextConfig;
