import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ararat Terrace Restaurant & Rooftop | Sultanahmet, İstanbul",
  description: "Sultanahmet'in zirvesinde, Ayasofya ve Sultanahmet Camii manzarası eşliğinde iki kıtanın lezzetleri. Ararat Terrace'ta romantik, şık ve unutulmaz bir akşam yemeği deneyimi.",
  keywords: [
    "Ararat Terrace",
    "Rooftop İstanbul",
    "Sultanahmet Teras Restoran",
    "Ayasofya Manzaralı Restoran",
    "İstanbul Romantik Restoran",
    "Sultanahmet Restaurant",
    "Premium Turkish Cuisine",
    "Istanbul Fine Dining",
  ],
  authors: [{ name: "Ararat Terrace" }],
  creator: "Ararat Terrace",
  publisher: "Ararat Terrace",
  metadataBase: new URL("https://ararat-terrace.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ararat Terrace Restaurant & Rooftop | Sultanahmet, İstanbul",
    description: "Sultanahmet'in zirvesinde, Ayasofya ve Sultanahmet Camii manzarası eşliğinde iki kıtanın lezzetleri. Romantik ve şık akşam yemekleri.",
    url: "https://ararat-terrace.com",
    siteName: "Ararat Terrace Restaurant & Rooftop",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ararat Terrace Restaurant & Rooftop - Ayasofya Manzarası",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ararat Terrace Restaurant & Rooftop | Sultanahmet, İstanbul",
    description: "Sultanahmet'in zirvesinde, Ayasofya ve Sultanahmet Camii manzarası eşliğinde iki kıtanın lezzetleri.",
    images: ["/og-image.jpg"],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://ararat-terrace.com",
  name: "Ararat Terrace Restaurant & Rooftop",
  image: "https://ararat-terrace.com/images/hero-view.jpg",
  url: "https://ararat-terrace.com",
  telephone: "+905342999414",
  priceRange: "$$$",
  servesCuisine: ["Turkish", "Ottoman", "Mediterranean", "Seafood", "Steaks"],
  address: {
    "@type": "PostalAddress",
    "streetAddress": "Sultan Ahmet Mah., Torun Sok., No:3",
    "addressLocality": "Sultanahmet",
    "addressRegion": "İstanbul",
    "postalCode": "34122",
    "addressCountry": "TR"
  },
  geo: {
    "@type": "GeoCoordinates",
    "latitude": "41.005510",
    "longitude": "28.978870"
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "23:30"
    }
  ],
  menu: "https://ararat-terrace.com/menu",
  acceptsReservations: "True"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Fallback theme-color and viewport tags */}
        <meta name="theme-color" content="#050505" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="min-h-full flex flex-col bg-[#050505] text-[#F5F5F7]">
        {children}
      </body>
    </html>
  );
}
