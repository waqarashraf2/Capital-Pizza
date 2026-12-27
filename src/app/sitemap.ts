import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://capitalpiza.com";

  const staticRoutes = ["", "/menu", "/deals", "/order", "/track", "/account"].map(
    (route) => ({
      url: `${baseUrl}${route}/`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.id}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
