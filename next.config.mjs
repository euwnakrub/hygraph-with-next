/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      new URL("https://placehold.co/150x150"),
      new URL("https://**.graphassets.com/**"),
    ],
  },
};

export default nextConfig;
