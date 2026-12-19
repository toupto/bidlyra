import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old .html addresses keep working for anyone who bookmarked them.
  async redirects() {
    return ["product", "solutions", "pricing", "about", "contact", "privacy", "terms"]
      .map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true }))
      .concat([{ source: "/index.html", destination: "/", permanent: true }]);
  },
};

export default nextConfig;
