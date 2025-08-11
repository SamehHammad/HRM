const createNextIntlPlugin = require('next-intl/plugin');
 
const withNextIntl = createNextIntlPlugin();
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: { 
    unoptimized: true,
    domains: ['images.pexels.com']
  },
};
 
module.exports = withNextIntl(nextConfig);