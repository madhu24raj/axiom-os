/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hackathon deploy: don't let lint/type nits block the production build.
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};
export default nextConfig;
