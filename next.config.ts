import type { NextConfig } from "next";

// Served under /gs1-digital-link so the site can later be reverse-proxied
// to https://scanova.io/gs1-digital-link without any path rewrites.
const nextConfig: NextConfig = {
  basePath: "/gs1-digital-link",
  async redirects() {
    return [
      {
        source: "/",
        destination: "/gs1-digital-link",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
