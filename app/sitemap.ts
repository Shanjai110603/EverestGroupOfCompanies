import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://everestcompanies.com"; // Placeholder URL for client concept
  
  const routes = ["", "/about", "/products", "/wholesale", "/gallery", "/sustainability", "/contact"];
  
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
