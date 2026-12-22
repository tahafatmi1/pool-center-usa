import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
import { CATEGORIES, PRODUCTS, BLOG_POSTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const staticPages = ["", "/shop", "/deals", "/services", "/pool-school", "/stores", "/about", "/contact", "/water-testing", "/faq", "/cart", "/checkout"];
  return [
    ...staticPages.map((p) => ({ url: `${base}${p || "/"}`, lastModified: new Date(), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.8 })),
    ...CATEGORIES.map((c) => ({ url: `${base}/shop/${c.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...PRODUCTS.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...BLOG_POSTS.map((b) => ({ url: `${base}/pool-school/${b.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
