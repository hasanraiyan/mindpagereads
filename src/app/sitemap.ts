import { MetadataRoute } from "next";
import { getAllBooks, getAllCategories } from "@/lib/books";
import { SITE_CONFIG } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const books = getAllBooks();
  const categories = getAllCategories();

  const staticRoutes = [
    "",
    "/books",
    "/videos",
    "/categories",
    "/about",
    "/disclaimer",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const bookRoutes = books.map((book) => ({
    url: `${SITE_CONFIG.url}/books/${book.slug}`,
    lastModified: book.publishedAt || new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${SITE_CONFIG.url}/categories/${cat.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...bookRoutes, ...categoryRoutes];
}
