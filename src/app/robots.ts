import { robotsFrom } from "@/lib/seo";
import { site } from "@/lib/seo.config";

export default function robots() {
  return robotsFrom(site);
}
