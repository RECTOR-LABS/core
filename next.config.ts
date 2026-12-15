import type { NextConfig } from "next";
import { SITE_URL } from "./src/lib/site";

const wwwHost = `www.${new URL(SITE_URL).hostname}`.replaceAll(".", "\\.");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: wwwHost }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
    }];
  },
  async headers() {
    const production = process.env.NODE_ENV === "production";

    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(production ? [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          {
            // Observe inline Next hydration and integrations before enforcing a policy.
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "form-action 'self'",
              "img-src 'self' data: https:",
              "style-src 'self' 'unsafe-inline'",
              "script-src 'self' https://va.vercel-scripts.com",
              "connect-src 'self' https://vitals.vercel-insights.com",
            ].join("; "),
          },
        ] : []),
      ],
    }];
  },
  outputFileTracingIncludes: {
    "/": ["./.v0-cms/**/*.md", "./content/work/**/*.md"],
    "/work": ["./.v0-cms/**/*.md", "./content/work/**/*.md"],
    "/work/*": ["./.v0-cms/**/*.md"],
  },
  experimental: {
    // Inline route CSS as a <style> tag in <head> instead of a render-blocking
    // <link>. Tailwind's atomic output is small per-page, so the HTML stays lean
    // while the browser can paint without the extra CSS round-trip. This is the
    // one lever that moves the mobile Lantern LCP (the only sub-perfect metric);
    // render-blocking-insight estimates ~100ms LCP/FCP savings from removing it.
    inlineCss: true,
  },
};

export default nextConfig;
