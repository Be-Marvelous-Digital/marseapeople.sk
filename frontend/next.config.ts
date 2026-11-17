import path from 'node:path';
import type { NextConfig } from 'next';

const lessRule = {
  loaders: [
    {
      loader: 'less-loader',
      options: { lessOptions: { paths: [path.join(import.meta.dirname, 'src')] } },
    },
  ],
  as: '*.css',
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['@unite/contracts'],
  turbopack: {
    root: path.join(import.meta.dirname, '..'),
    rules: { '*.less': lessRule },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
