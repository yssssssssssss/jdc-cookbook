import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true, // 静态导出需要禁用图片优化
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
