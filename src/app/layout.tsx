import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Whatsapp from "./components/whatsapp/Whatsapp";
import JsonLd from "@/components/seo/JsonLd";
import { rootMetadata, localBusinessJsonLd } from "@/lib/seo";
import { site } from "@/lib/seo.config";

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

export const metadata: Metadata = rootMetadata(site);

export const viewport: Viewport = { themeColor: site.themeColor };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${syne.variable} ${spaceGrotesk.variable}`}>
        <JsonLd data={localBusinessJsonLd(site)} />
        <Header />
        {children}
        <Whatsapp />
        <Footer />
      </body>
    </html>
  );
}
