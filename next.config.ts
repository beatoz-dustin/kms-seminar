import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "docs.aws.amazon.com",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
