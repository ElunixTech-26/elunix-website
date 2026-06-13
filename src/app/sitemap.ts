import type { MetadataRoute } from "next";

const rotas: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", priority: 0.7, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contato", priority: 0.6, changeFrequency: "yearly" },
  { path: "/canoasSeo", priority: 0.9, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.elunix.tech";
  const lastModified = new Date();

  return rotas.map((rota) => ({
    url: `${baseUrl}${rota.path}`,
    lastModified,
    changeFrequency: rota.changeFrequency,
    priority: rota.priority,
  }));
}
