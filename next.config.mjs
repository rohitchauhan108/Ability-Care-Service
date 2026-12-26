/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  allowedDevOrigins: [
    '127.0.0.1',
    'localhost',
    '**.localhost',
    '**.run.app',
    '*.run.app',
    '**.asia-east1.run.app',
    'aistudio.google.com',
    '**.google.com',
  ],
};

export default nextConfig;
