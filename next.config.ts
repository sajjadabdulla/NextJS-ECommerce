
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
        pathname: '/**', // ✅ allow all image paths from that domain
      },
    ],
  },
};

export default nextConfig;
