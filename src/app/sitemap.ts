import type { MetadataRoute } from "next";
import { business, pages } from "@/content/business";
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: business.url + path }));
}
