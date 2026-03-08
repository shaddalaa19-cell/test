/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'e-commerce.misr.com',
        port: '',
        pathname: '/route_academy/**',
      },

    ],
  },
}
module.exports = nextConfig