/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ['lucide-react', '@dnd-kit/core', '@dnd-kit/sortable'],
  },
  
  // Configure for TinkerBot Agency subdirectory (Netlify)
  basePath: process.env.NODE_ENV === 'production' ? '/app/P1' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/app/P1' : '',
  
  // Netlify-specific configuration
  trailingSlash: true,
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    domains: ['res.cloudinary.com', 'images.unsplash.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.cloudinary.com',
      },
    ],
  },
  
  // Enable compression
  compress: true,
  
  // Cross-platform configuration
  env: {
    NEXT_PUBLIC_PLATFORM: process.env.NEXT_PUBLIC_PLATFORM || 'web',
  },
  
  // API configuration
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ];
  },
  
  // Headers for security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  
  // Webpack configuration for cross-platform support
  webpack: (config, { isServer }) => {
    // Handle node modules that might not be available in browser
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    
    return config;
  },
  
  // Enable SWC minification
  swcMinify: true,
  
  // Disable telemetry
  telemetry: false,
};

module.exports = nextConfig;
