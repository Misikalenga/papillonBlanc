import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // /images : photos du dépôt · /media : photos envoyées depuis l'admin
    localPatterns: [{ pathname: "/images/**" }, { pathname: "/media/**" }],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "16mb", // envoi de photos depuis l'admin
    },
  },
};

export default nextConfig;
