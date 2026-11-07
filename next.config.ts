import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vphjjtnngnafggcclnng.supabase.co",
      },
    ],
  },
};

export default nextConfig;

