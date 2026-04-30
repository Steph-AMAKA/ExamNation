/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  assetPrefix: process.env.NODE_ENV === 'production' ? '/ExamNation' : undefined,
  basePath: process.env.NODE_ENV === 'production' ? '/ExamNation' : undefined,
  typescript: {
    ignoreBuildErrors: true,
  }
}

export default nextConfig
