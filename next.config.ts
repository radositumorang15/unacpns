import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse"],
  env: {
    GEMINI_API_KEY:
      process.env.GEMINI_API_KEY || "REDACTED_GEMINI_API_KEY",
    GEMINI_MODEL_FAST: "gemini-3.1-flash-lite",
    GEMINI_MODEL_PRO: "gemini-3.1-flash-lite",
  },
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

