import path from 'node:path';
import type { NextConfig } from 'next';
import IMAGE_WIDTHS from './src/image-widths.json';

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
    loader: 'custom',
    loaderFile: './src/image-loader.ts',
    imageSizes: IMAGE_WIDTHS.slice(0, 1),
    deviceSizes: IMAGE_WIDTHS.slice(1),
  },
};

export default nextConfig;
