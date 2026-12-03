// Dados compartilhados entre as seções. Mudou o WhatsApp ou um projeto? Muda só aqui.

export const WHATSAPP_URL =
  "https://wa.me/5551993936710?text=" +
  encodeURIComponent("Olá! Vim pelo site da Elunix e queria conversar sobre o meu negócio.");

export type Projeto = {
  nome: string;
  cidade: string;
  tipo: string;
  feito: string; // o que a Elunix fez no projeto
  dominio: string;
  link: string;
  img: string;
};

export const PROJETOS: Projeto[] = [
  {
    nome: "Terapias do Corpo",
    cidade: "Porto Alegre, RS",
    tipo: "Site institucional",
    feito: "Site completo e perfil no Google Meu Negócio",
    dominio: "terapiasdocorpo.com.br",
    link: "https://terapiasdocorpo.com.br/",
    img: "/terapias-do-corpo-desktop.png",
  },
  {
    nome: "J.A Segurança Eletrônica",
    cidade: "Canoas, RS",
    tipo: "Site institucional",
    feito: "Site e SEO local para buscas de segurança em Canoas",
    dominio: "jasegurancars.com.br",
    link: "https://jasegurancars.com.br/",
    img: "/ja-seguranca-desktop.png",
  },
  {
    nome: "Dra. Daniela da Silveira",
    cidade: "Canoas, RS",
    tipo: "Landing page",
    feito: "Landing page para atendimento dermatofuncional",
    dominio: "danidermato.com",
    link: "https://danidermato.com/",
    img: "/danidermato-desktop.png",
  },
  {
    nome: "Pit Stop Centro Automotivo",
    cidade: "Canoas, RS",
    tipo: "Landing page",
    feito: "Landing page",
    dominio: "pitstopcanoas.com.br",
    link: "https://pitstopcanoas.com.br/",
    img: "/pitstopcanoas-desktop.png",
  },
];

// Depoimentos REAIS. Enquanto estiver vazio, a seção não aparece no site.
// Formato: { texto: "...", nome: "Dani Elgert", negocio: "Terapias do Corpo" }
export const DEPOIMENTOS: { texto: string; nome: string; negocio: string }[] = [];
