import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/seo.config";

// A página é 'use client' e não pode exportar metadata. Por isso os metadados ficam neste layout.
export const metadata = pageMetadata(site, {
  title: "Criação de Sites e SEO Local em Canoas",
  description: "Sites, landing pages, manutenção, SEO local e Google Meu Negócio para negócios de Canoas e Porto Alegre. Veja o que está incluso em cada serviço.",
  path: "/services",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
