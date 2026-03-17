/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true
  },
  // در حالت توسعه کش را خالی نگه می‌دارد تا تغییرات فوری دیده شوند
  onDemandEntries: {
    maxInactiveAge: 0,
    pagesBufferLength: 0
  }
};

export default nextConfig;

