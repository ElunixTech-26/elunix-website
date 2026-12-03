import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/seo.config";

// A página é 'use client' e não pode exportar metadata. Por isso os metadados ficam neste layout.
export const metadata = pageMetadata(site, {
  title: "Contato e Orçamento",
  description: "Fale com a Elunix pelo WhatsApp ou pelo formulário e receba uma proposta para o site do seu negócio em Canoas, Porto Alegre e região.",
  path: "/contato",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
