import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tc.z.wiki',
        port: '',
        pathname: '/autoupload/**',
      },
      {
        protocol: 'https',
        hostname: 'tc-new.z.wiki',
        port: '',
        pathname: '/autoupload/**',
      },
    ],
  },
};

export default nextConfig;
