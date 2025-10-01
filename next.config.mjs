/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      new URL('https://placehold.co/150x150'),
    ]
  },
}

export default nextConfig