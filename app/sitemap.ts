import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getCars } from "@/lib/cars";
import { getSiteUrl, isPlaceholderSlug } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife({
    stale: 300,
    revalidate: 300,
    expire: 3600,
  });

  const baseUrl = getSiteUrl();
  if (!baseUrl) {
    return [];
  }
  const generatedAt = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: generatedAt,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/cars`,
      lastModified: generatedAt,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/self-drive-car-rental-meghalaya`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/rental-terms-faq`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const cars = await getCars();
  const carRoutes: MetadataRoute.Sitemap = cars
    .filter((car) => car.isActive && !isPlaceholderSlug(car.slug))
    .map((car) => ({
      url: `${baseUrl}/cars/${car.slug}`,
      lastModified: car.updatedAt ? new Date(car.updatedAt) : generatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...carRoutes];
}
