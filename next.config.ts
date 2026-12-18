import type { NextConfig } from "next";

/**
 * Old WordPress URLs -> new URLs (permanent redirects).
 * Keeps Google rankings and any inbound links working after the domain switch.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/portfolio/portfolio", destination: "/plants", permanent: true },
      { source: "/portfolio", destination: "/plants", permanent: true },
      {
        source: "/service/ready-mix-concrete-2",
        destination: "/products/ready-mix-concrete",
        permanent: true,
      },
      {
        source: "/service/concrete-solid-blocks",
        destination: "/products/concrete-solid-blocks",
        permanent: true,
      },
      {
        source: "/service/coarse-fine-aggregates",
        destination: "/products/aggregates",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
