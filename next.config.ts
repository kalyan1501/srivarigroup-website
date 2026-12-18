import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - default: the real site (server build, 301 redirects, optimized images).
 *  - PAGES=1: a static preview for GitHub Pages, served from /srivarigroup-website.
 *    Static hosting cannot do redirects or image optimization, so those are skipped.
 */
const isPages = process.env.PAGES === "1";
const basePath = isPages ? "/srivarigroup-website" : "";

/**
 * Old WordPress URLs -> new URLs (permanent redirects).
 * Keeps Google rankings and any inbound links working after the domain switch.
 */
const redirects = [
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

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        env: {
          NEXT_PUBLIC_BASE_PATH: basePath,
          NEXT_PUBLIC_SITE_ORIGIN: "https://kalyan1501.github.io",
          NEXT_PUBLIC_PREVIEW: "1",
        },
        images: {
          qualities: [75, 90],
          loader: "custom" as const,
          loaderFile: "./src/lib/pages-image-loader.ts",
        },
      }
    : {
        images: { qualities: [75, 90] },
        async redirects() {
          return redirects;
        },
      }),
};

export default nextConfig;
