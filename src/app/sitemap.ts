import type { MetadataRoute } from "next";
import { site, approachPages } from "@/data/site";
import { products } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/about/mission-values",
    "/about/people",
    "/about/community",
    "/about/news",
    "/products",
    ...products.map((p) => `/products/${p.slug}`),
    "/approach",
    ...approachPages.map((p) => `/approach/${p.slug}`),
    "/plants",
    "/recognition/clients",
    "/recognition/affiliations",
    "/vendors",
    "/careers",
    "/careers/life",
    "/contact",
    "/privacy",
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
