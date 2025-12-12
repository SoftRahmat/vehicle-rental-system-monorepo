/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@vehiclerental/ui', '@vehiclerental/api', '@vehiclerental/types']
};
module.exports = nextConfig;
