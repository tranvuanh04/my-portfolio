/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Allow local network devices (e.g. phone on same Wi-Fi) to access dev server
  allowedDevOrigins: ['192.168.1.73'],
}

export default nextConfig
