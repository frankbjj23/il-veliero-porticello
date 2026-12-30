import type { Metadata } from "next";
import { mapsUrl, siteUrl } from "./venue";
import "./globals.css";

const title = "Il Veliero Porticello | Bar, panineria e cocktail sul mare";
const description =
  "Il Veliero a Porticello, in Via Francesco Zizzo 41. Scopri il menu con i prezzi e le recensioni. Panini, bruschette e aperitivi in terrazza sul mare.";
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "Il Veliero",
  "@id": `${siteUrl}/#il-veliero`,
  description,
  url: siteUrl,
  image: `${siteUrl}/og.png`,
  telephone: "+39 327 620 4411",
  priceRange: "€",
  servesCuisine: ["Panini", "Cocktail", "Caffetteria"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Francesco Zizzo, 41",
    addressLocality: "Porticello",
    postalCode: "90017",
    addressRegion: "PA",
    addressCountry: "IT",
  },
  hasMenu: `${siteUrl}/#menu`,
  hasMap: mapsUrl,
  geo: { "@type": "GeoCoordinates", latitude: 38.0900832, longitude: 13.5395638 },
  sameAs: [mapsUrl],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "-UIvYsLhHlD7jd9KyLcBDToGOufzDD-ieMM0np-AHdU",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.png", type: "image/png", sizes: "96x96" },
      { url: "/il-veliero.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: siteUrl,
    siteName: "Il Veliero",
    title,
    description,
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 908,
        alt: "Il Veliero a Porticello, terrazza vista mare con spritz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; img-src 'self' data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; upgrade-insecure-requests"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
