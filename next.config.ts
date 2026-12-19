import type { NextConfig } from "next";

// Turbopack spawns PostCSS child processes via PATH 'node'. Force v20 first
// so those children don't pick up the system Node v14.17.4.
const NVM_V20 = '/Users/abhipatodi/.nvm/versions/node/v20.20.2/bin';
if (process.env.PATH && !process.env.PATH.startsWith(NVM_V20)) {
  process.env.PATH = `${NVM_V20}:${process.env.PATH}`;
}

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Only our own pages may frame us (portal embeds same-origin prototypes)
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

const nextConfig: NextConfig = {
  // Pin the workspace root: a stray package-lock.json in the parent folder
  // makes Turbopack pick the wrong root and 404 every route in dev.
  turbopack: { root: process.cwd() },
  // Internal HTML reports read from disk at request time by /admin/money/ads-reviews.
  outputFileTracingIncludes: {
    '/admin/money/ads-reviews': ['./admin-reports/**'],
    '/admin/money/ads-reviews/[slug]': ['./admin-reports/**'],
    // Fonts for the link-preview pictures (lib/ogCard.tsx).
    '/og/[kind]/[slug]': ['./assets/og/**'],
    '/og-image.png': ['./assets/og/**'],
  },
  // Two old posts removed 18 Dec 2026 (unprovable numbers); send their
  // addresses to the posts that cover the topic properly.
  async redirects() {
    return [
      // One address for the site: every www page forwards, in one hop, to the
      // same page on rachnabuilds.com (308). Task 3b, 19 Dec 2026.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.rachnabuilds.com' }],
        destination: 'https://rachnabuilds.com/:path*',
        permanent: true,
      },
      { source: '/blog/shopify-conversion-mistakes', destination: '/blog/shopify-conversion-audit-checklist', permanent: true },
      { source: '/blog/shopify-pagespeed-optimization-guide', destination: '/blog/shopify-speed-benchmarks-2026', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
