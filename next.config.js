/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for CloudFront/Cloudflare Pages deployment
  output: 'export',

  // Required for static export - images must be unoptimized
  images: {
    unoptimized: true,
  },

  // Trailing slashes for better static hosting compatibility
  trailingSlash: true,

  // Strict mode for development
  reactStrictMode: true,

  // Experimental features
  experimental: {
    // Typed routes disabled for now due to trailing slash incompatibility
    // typedRoutes: true,
  },

  // Environment variables (public ones for client-side)
  env: {
    NEXT_PUBLIC_APP_NAME: 'Lumina',
  },

  // Webpack configuration
  webpack: (config) => {
    // Handle SVG imports
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    })
    return config
  },
}

export default nextConfig
