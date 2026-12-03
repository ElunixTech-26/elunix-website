// Dados do site da Elunix. Único arquivo de SEO que muda de projeto pra projeto.
import type { SiteConfig } from "./seo";

export const site: SiteConfig = {
  name: "Elunix",
  url: "https://www.elunix.tech",
  title: "Elunix | Sites e SEO Local em Canoas e Porto Alegre",
  description:
    "Criação de sites, SEO local e Google Meu Negócio em Canoas e Porto Alegre, com acompanhamento todo mês. Fale com a Elunix pelo WhatsApp.",
  locale: "pt_BR",
  ogImage: "/og-image.png",
  telephone: "+5551993936710",
  themeColor: "#6366f1",
  backgroundColor: "#070b16",
  type: "ProfessionalService",
  address: { locality: "Canoas", region: "RS", country: "BR" },
  geo: { latitude: -29.9176, longitude: -51.1836 },
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  ],
  areaServed: ["Canoas", "Porto Alegre", "Esteio", "Sapucaia do Sul", "São Leopoldo", "Novo Hamburgo"],
  sameAs: ["https://www.instagram.com/elunixtech/"],
  priceRange: "$$",
  services: [
    { nome: "Criação de sites", descricao: "Sites institucionais rápidos, feitos do zero e otimizados para o Google.", path: "/services#sites" },
    { nome: "Landing pages", descricao: "Páginas de conversão focadas em levar o cliente ao WhatsApp.", path: "/services#landing" },
    { nome: "Manutenção de sites", descricao: "Atualizações, conteúdo novo, ajustes e segurança todo mês.", path: "/services#manutencao" },
    { nome: "SEO local", descricao: "Otimização para aparecer nas buscas da sua cidade.", path: "/services#seo" },
    { nome: "Google Meu Negócio", descricao: "Gestão mensal do perfil: posts, fotos e respostas às avaliações.", path: "/services#gmb" },
  ],
  googleVerification: "8dJD2lCz7-eOaoKRRlPqLgqSnBjLyEgJ5i9AZXK3-Po",
};
