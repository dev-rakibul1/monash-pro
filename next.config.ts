import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    domains: [
      'res.cloudinary.com',
      'images.pexels.com',
      's.alicdn.com',
      'sc04.alicdn.com',
      'm.media-amazon.com',
      'placehold.co',
      'picsum.photos',
    ],
  },
}

export default nextConfig
