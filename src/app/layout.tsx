import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Whatsapp from "./components/whatsapp/Whatsapp";

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'], 
  variable: '--font-display',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '600', '700'], 
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: "Elunix | Criação de Sites e SEO Local em Canoas e Porto Alegre",
  description:
    "A Elunix cria sites rápidos, modernos e otimizados para o Google. Desenvolvimento web e SEO local para clínicas, oficinas, salões e negócios de Canoas, Porto Alegre e região. Solicite um orçamento sem compromisso.",

  robots: {
    index: true,
    follow: true,
  },

  // ── Open Graph (WhatsApp, Facebook, LinkedIn)
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.elunix.tech",
    siteName: "Elunix",
    title: "Elunix | Criação de Sites e SEO Local em Canoas e Porto Alegre",
    description:
      "A Elunix cria sites rápidos, modernos e otimizados para o Google. Desenvolvimento web e SEO local para negócios de Canoas, Porto Alegre e região. Solicite um orçamento sem compromisso.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elunix | Criação de Sites e SEO Local",
      },
    ],
  },

  manifest: "/manifest.json",
  icons: {
    icon: ["/icon-96x96.png", "/favicon.ico"],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "8dJD2lCz7-eOaoKRRlPqLgqSnBjLyEgJ5i9AZXK3-Po", 
  },
};

const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  name: "Elunix",
  description:
    "Agência de criação de sites, desenvolvimento web e SEO local em Canoas e região metropolitana de Porto Alegre. Sites rápidos e otimizados para o Google, com foco em gerar mais clientes para negócios locais e profissionais autônomos.",
  url: "https://www.elunix.tech",
  telephone: "+55 51 99393-6710",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Canoas",
    addressRegion: "RS",
    addressCountry: "BR",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Canoas",
    },
    {
      "@type": "City",
      name: "Porto Alegre",
    },
    {
      "@type": "City",
      name: "Esteio",
    },
    {
      "@type": "City",
      name: "Sapucaia do Sul",
    },
    {
      "@type": "City",
      name: "São Leopoldo",
    },
    {
      "@type": "City",
      name: "Novo Hamburgo",
    },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: -29.9176,
    longitude: -51.1836,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/elunixtech/",
    "https://www.instagram.com/lp.dev_/",
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${syne.variable} ${spaceGrotesk.variable}`}>
        <Header />
        {children}
        <Whatsapp />
        <Footer />
      </body>
    </html>
  );
}
