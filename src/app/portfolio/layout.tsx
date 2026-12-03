import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/seo.config";

// A página é 'use client' e não pode exportar metadata. Por isso os metadados ficam neste layout.
export const metadata = pageMetadata(site, {
  title: "Portfólio de Sites em Canoas e Porto Alegre",
  description: "Veja sites e landing pages que a Elunix criou para negócios de Canoas e Porto Alegre, de clínicas e oficinas a segurança eletrônica.",
  path: "/portfolio",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
