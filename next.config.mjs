/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page here is static content, so Next prerenders them all at build
  // time. Google receives finished HTML, exactly as it did from the old
  // hand-written files.
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
