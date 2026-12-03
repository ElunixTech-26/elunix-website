import { manifestFrom } from "@/lib/seo";
import { site } from "@/lib/seo.config";

export default function manifest() {
  return manifestFrom(site);
}
