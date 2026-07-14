import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/layout/LanguageProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AIChatbot from "@/components/layout/AIChatbot";
import CookieConsent from "@/components/layout/CookieConsent";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Everest Group of Companies | Premium Natural Honey & Organic Products",
  description: "Established in 2007 in Pollachi, Tamil Nadu, Everest Group of Companies is a premier manufacturer, wholesaler, and exporter of 100% pure forest honey, organic honey, cow ghee, and natural wellness products.",
  keywords: ["Raw Honey", "Organic Honey", "Wild Forest Honey", "Kurinji Honey", "Pollachi Honey Manufacturer", "Everest Honey", "Bee Pollen", "Pure Honey Wholesaler India"],
  authors: [{ name: "Everest Group of Companies" }],
  openGraph: {
    title: "Everest Group of Companies | Premium Natural Honey",
    description: "Premium honey and natural products from Pollachi, Tamil Nadu. Trusted wholesale supplier and manufacturer since 2007.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema Markup representing Food Establishment & Local Business info
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": "Everest Group of Companies",
    "description": "Premium manufacturer, supplier, and exporter of 100% pure natural forest honey, organic honey, cow ghee, and natural wellness products based in Pollachi, Tamil Nadu.",
    "foundingDate": "2007",
    "image": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600",
    "telephone": "+919876543210",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "SH-21, Unjavelampatti",
      "addressLocality": "Pollachi",
      "addressRegion": "Tamil Nadu",
      "postalCode": "642003",
      "addressCountry": "IN"
    },
    "hasMap": "https://maps.google.com/?q=Pollachi+Unjavelampatti",
    "sameAs": [
      "https://www.tradeindia.com/everest-group-of-companies-61496836/",
      "https://www.exportersindia.com/everest-group-companies/"
    ]
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider>
          {/* Scroll progress indicator bar */}
          <div className="scroll-progress" />
          
          <Navbar />
          
          <main className="flex-1">
            {children}
          </main>
          
          <Footer />
          <AIChatbot />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
