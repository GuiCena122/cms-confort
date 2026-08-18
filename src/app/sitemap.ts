import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://cms-confort.vercel.app";

  const routes = [
    { path: "/accueil", priority: 1.0 },
    { path: "/services", priority: 0.9 },
    { path: "/reservations", priority: 0.9 },
    { path: "/contact", priority: 0.8 },
    { path: "/avis", priority: 0.7 },
    { path: "/profil", priority: 0.5 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
