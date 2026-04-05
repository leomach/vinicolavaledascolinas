import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vinicolavaledascolinas.com.br"),
  title: "Vinícola Vale das Colinas | Vinhos Artesanais do Agreste Pernambucano",
  description: "Conheça a primeira vinícola do Agreste Pernambucano em Garanhuns. Vinhos artesanais, visitas guiadas, piqueniques e enoturismo de alta qualidade.",
  keywords: ["vinícola", "vinhos", "enoturismo", "Garanhuns", "Pernambuco", "Agreste", "vinhos artesanais", "visita guiada", "Vale das Colinas"],
  authors: [{ name: "Vinícola Vale das Colinas" }],
  creator: "Vinícola Vale das Colinas",
  publisher: "Vinícola Vale das Colinas",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Vinícola Vale das Colinas | Vinhos Artesanais do Agreste Pernambucano",
    description: "Descubra o enoturismo no Agreste Pernambucano. Vinhos premiados, paisagens exuberantes e experiências únicas em Garanhuns.",
    url: "https://www.vinicolavaledascolinas.com.br",
    siteName: "Vinícola Vale das Colinas",
    images: [
      {
        url: "/img/photos/vale05-2025-0200.webp",
        width: 1200,
        height: 630,
        alt: "Vista da Vinícola Vale das Colinas",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinícola Vale das Colinas | Garanhuns, PE",
    description: "Vinhos artesanais e experiências de enoturismo no coração do Agreste Pernambucano.",
    images: ["/img/photos/vale05-2025-0200.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Winery",
    "name": "Vinícola Vale das Colinas",
    "image": "https://www.vinicolavaledascolinas.com.br/img/photos/vale05-2025-0200.webp",
    "@id": "https://www.vinicolavaledascolinas.com.br",
    "url": "https://www.vinicolavaledascolinas.com.br",
    "telephone": "+5587999334052",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Fazenda São Silvestre",
      "addressLocality": "Garanhuns",
      "addressRegion": "PE",
      "postalCode": "55290-000",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -8.8902,
      "longitude": -36.4929
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Friday",
        "opens": "12:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "opens": "10:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
      "https://www.instagram.com/valedascolinas"
    ]
  };

  return (
    <html lang="pt-BR" className={`${roboto.variable} h-full antialiased`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-roboto">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
