import type { NextConfig } from "next";
import { SITE_URL } from "./src/lib/site";

const wwwHost = `www.${new URL(SITE_URL).hostname}`.replaceAll(".", "\\.");

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: wwwHost }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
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
