/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages are fresh for 1 hour (their `revalidate`). After that a CDN may keep
  // serving the old copy while it refreshes in the background, but never for
  // more than 1 day in total (Next.js default is 1 year).
  expireTime: 86400,
  experimental: {
    staleTimes: {
      // Keep stale data for 5 minutes while revalidating
      dynamic: 300,
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "i3.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "i.ytimg.com", port: "", pathname: "/vi/**"},
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/**',
      },
    ],
  },
  // Old pagination links used ?page=N, which forced a server render on every
  // request. Send them to the cached /<section>/page/N routes instead.
  async redirects() {
    const pageQuery = [{ type: "query" as const, key: "page", value: "(?<page>[2-9]|[1-9]\\d+)" }];
    return ["videos", "shorts", "insights"].map((section) => ({
      source: `/${section}`,
      has: pageQuery,
      destination: `/${section}/page/:page`,
      permanent: true,
    }));
  },
  // async headers() {
  //   return [
  //     {
  //       source: '/videos/:path*',
  //       headers: [
  //         {
  //           key: 'Cache-Control',
  //           value: 'public, max-age=43200, stale-while-revalidate=7200',
  //         }
  //       ],
  //     },
  //   ];
  // },
};

export default nextConfig;