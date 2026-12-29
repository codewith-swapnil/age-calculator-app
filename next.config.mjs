/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/age-calculator-app',
  assetPrefix: '/age-calculator-app/',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
