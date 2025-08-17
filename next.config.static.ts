import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ✅ Export site as static HTML for GitHub Pages
  output: 'export',

  // ✅ Keep your existing settings
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true, // required for GitHub Pages
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
        port: '',
        pathname: '/**',
      }
    ],
  },

  // ✅ Tell Next.js your repo name so paths work
  basePath: '/esk-cameroun',
  assetPrefix: '/esk-cameroun/',

  // ✅ Exclude AI functionality for static export
  experimental: {
    // Disable features that don't work with static export
    serverComponentsExternalPackages: ['genkit', '@genkit-ai/next', '@genkit-ai/googleai'],
  },

  // ✅ Custom webpack config to exclude problematic modules
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Exclude server-side only packages from client bundle
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

export default nextConfig;
