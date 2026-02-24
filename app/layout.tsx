import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kalpatatva.com"),
  title: {
    default: "Kalpatatva – Pure Organic Goodness from Nature",
    template: "%s | Kalpatatva",
  },
  description:
    "Kalpatatva brings you the finest certified organic millets, rice, and spices — nourishing your family the way nature intended. Sourced directly from trusted farmers across India. Based in Hyderabad.",
  keywords: [
    "organic millets",
    "organic rice",
    "organic spices",
    "kalpatatva",
    "natural food",
    "foxtail millet",
    "ragi finger millet",
    "brown basmati rice",
    "red rice",
    "black rice",
    "turmeric",
    "organic food Hyderabad",
    "chemical free food India",
  ],
  authors: [{ name: "Kalpatatva Consumer Products Private Limited" }],
  creator: "Kalpatatva",
  publisher: "Kalpatatva Consumer Products Private Limited",

  // Favicon & icons
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
    shortcut: "/favicon.svg",
  },

  // Web app manifest
  manifest: "/site.webmanifest",

  // Open Graph (social sharing)
  openGraph: {
    type: "website",
    url: "https://kalpatatva.com",
    siteName: "Kalpatatva",
    title: "Kalpatatva – Pure Organic Goodness from Nature",
    description:
      "Certified organic millets, rice, and spices sourced directly from Indian farmers. Zero chemicals. Hyderabad, India.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Kalpatatva – Pure Organic Goodness from Nature",
      },
    ],
    locale: "en_IN",
  },

  // Twitter / X card
  twitter: {
    card: "summary_large_image",
    title: "Kalpatatva – Pure Organic Goodness from Nature",
    description:
      "Certified organic millets, rice, and spices sourced directly from Indian farmers.",
    images: ["/og-image.svg"],
  },

  // robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Geo / business info
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": "17.4618;78.3517",
    "ICBM": "17.4618, 78.3517",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Theme color for browser chrome */}
        <meta name="theme-color" content="#15803d" />
        {/* Structured data – Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Kalpatatva Consumer Products Private Limited",
              description:
                "Certified organic millets, rice, and spices sourced directly from Indian farmers.",
              url: "https://kalpatatva.com",
              telephone: "+91-85007-34056",
              email: "connect@kalpatatva.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Kondapur",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500084",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 17.4618,
                longitude: 78.3517,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "09:00",
                closes: "18:00",
              },
              sameAs: [],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Organic Food Products",
                itemListElement: [
                  {
                    "@type": "OfferCatalog",
                    name: "Organic Millets",
                  },
                  {
                    "@type": "OfferCatalog",
                    name: "Organic Rice",
                  },
                  {
                    "@type": "OfferCatalog",
                    name: "Organic Spices",
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
