import type { MetadataRoute } from "next";
import { siteUrl, indexExperience, experiencePath } from "@/lib/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [{ url: siteUrl.href }];
  if (indexExperience) routes.push({ url: new URL(experiencePath, siteUrl).href });
  return routes;
}
