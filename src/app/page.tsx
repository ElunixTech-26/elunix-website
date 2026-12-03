import Hero from "./components/sections/hero/Hero";
import Clientes from "./components/sections/clientes/Clientes";
import Problema from "./components/sections/problema/Problema";
import Servicos from "./components/sections/servicos/Servicos";
import Cases from "./components/sections/cases/Cases";
import Processo from "./components/sections/processo/Processo";
import Depoimentos from "./components/sections/depoimentos/Depoimentos";
import Faq from "./components/sections/faq/Faq";
import CtaFinal from "./components/sections/ctaFinal/CtaFinal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/seo.config";

export const metadata = pageMetadata(site, {
  description: site.description,
  path: "/",
});

// Home v2: Server Component (sem 'use client'). Cada seção é um componente isolado.
export default function Home() {
  return (
    <>
      <Hero />
      <Clientes />
      <Problema />
      <Servicos />
      <Cases />
      <Processo />
      <Depoimentos />
      <Faq />
      <CtaFinal />
    </>
  );
}
