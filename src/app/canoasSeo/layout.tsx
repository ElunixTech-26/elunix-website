import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/seo.config";

// A página é 'use client' e não pode exportar metadata. Por isso os metadados ficam neste layout.
export const metadata = pageMetadata(site, {
  title: "Criação de Sites em Canoas",
  description: "Criação de sites em Canoas com SEO local para o seu negócio aparecer no Google. Sites rápidos, feitos do zero. Peça sua proposta pelo WhatsApp.",
  path: "/canoasSeo",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
