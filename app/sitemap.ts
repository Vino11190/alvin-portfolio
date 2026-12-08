import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://alvinnewmansamuels.co.uk",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: "https://alvinnewmansamuels.co.uk/projects/retailflow", changeFrequency: "monthly", priority: 0.8 },
  ];
}