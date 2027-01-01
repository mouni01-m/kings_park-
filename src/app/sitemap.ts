import type { MetadataRoute } from "next";
import { activityCategories } from "@/lib/activity-galleries";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/academics", "/academics/nursery", "/academics/primary",
    "/admissions", "/activities", "/school-life", "/gallery", "/contact",
    "/parent-corner", ...activityCategories.map(({ slug }) => `/activities/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, `${siteUrl}/`).toString() }));
}
