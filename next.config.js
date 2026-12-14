/** @type {import('next').NextConfig} */

// Old index-based project URLs, kept working so existing links don't break.
const legacyProjects = ['bleeprs', 'signature-bank', 'codessy', 'bleeprs-admin', 'soccerwiz'];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return legacyProjects.map((slug, i) => ({
      source: `/projectDetails/${i}`,
      destination: `/projects/${slug}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
