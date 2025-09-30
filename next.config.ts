import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // images: {
  //   domains: ['a.storyblok.com'],
  // },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'a.storyblok.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
