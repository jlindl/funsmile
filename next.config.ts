import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async redirects() {
    return [
      // Flavours renamed before launch.
      { source: "/flavours/watermelon-fresh", destination: "/flavours/watermelon-wave", permanent: true },
      { source: "/flavours/cotton-candy", destination: "/flavours/strawberry-smile", permanent: true },
      // US spelling typed on the UK site and the other way round.
      { source: "/flavors/:slug", destination: "/flavours/:slug", permanent: true },
      { source: "/us/flavours/:slug", destination: "/us/flavors/:slug", permanent: true },
    ];
  },

  async rewrites() {
    return [
      // IndexNow looks for its key file at /<key>.txt. The route only answers for the key in INDEXNOW_KEY.
      { source: "/:key([a-f0-9]{32}).txt", destination: "/api/indexnow-key?key=:key" },
    ];
  },

  async headers() {
    return [
      {
        // The production build is also reachable on *.vercel.app. Keep every copy of the site
        // that is not on funsmilelab.com out of search engines.
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
