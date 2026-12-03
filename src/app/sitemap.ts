import { sitemapFrom } from "@/lib/seo";
import { site } from "@/lib/seo.config";

export default function sitemap() {
  return sitemapFrom(site, [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" },
    { path: "/canoasSeo", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contato", priority: 0.6, changeFrequency: "yearly" },
  ]);
}
