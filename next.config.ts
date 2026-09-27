import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: a stray package-lock.json further up the tree makes
  // Turbopack infer the home directory instead of this project.
  turbopack: { root: path.resolve(import.meta.dirname) },

  images: {
    // TODO(launch): drop these once real photography is served from /public or a CDN.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
