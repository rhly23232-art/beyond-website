import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Two concepts were renamed; keep previously shared links working.
  async redirects() {
    return [
      { source: '/prototypes/ofir/:path*', destination: '/prototypes/fine-gold/:path*', permanent: true },
      { source: '/prototypes/zigug/:path*', destination: '/prototypes/dolce/:path*', permanent: true },
    ];
  },
  async headers() {
    const cache = (value: string) => [{ key: 'Cache-Control', value }];
    const forever = cache('public, max-age=31536000, immutable');
    // Not versioned by name, so a replaced file shows up within a day.
    const day = cache('public, max-age=86400, stale-while-revalidate=604800');
    return [
      { source: '/(.*)', headers: securityHeaders },
      { source: '/prototypes/:path*.(webp|png|mp4)', headers: day },
      { source: '/prototypes/:path*/:file(gsap.min.js|ScrollTrigger.min.js|lenis.min.js)', headers: day },
      { source: '/catalog/img/:path*', headers: day },
      { source: '/prototypes/:path*.woff2', headers: forever },
      // Requested with ?v=<content hash> — see scripts/build-previews.mjs.
      { source: '/work/previews/:path*', headers: forever },
    ];
  },
};

export default nextConfig;
