import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
})

// Canlı site www alt alan adında açılıyor; canonical ve tüm mutlak URL'ler
// buna göre olmalı, yoksa Google yönlendiren adresi canonical olarak görür.
const SITE_URL = "https://www.ocaklarnakliyat.com"
const TITLE = "Ocaklar Nakliyat | Şehirler Arası ve Evden Eve Nakliyat"
const DESCRIPTION =
  "Ocaklar Nakliyat ile şehirler arası ve evden eve nakliyatta sigortalı, özel paketlemeli taşımacılık. Ücretsiz fiyat teklifi için arayın: 0530 408 30 28."
const PHONE = "+905304083028"

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MovingCompany",
      "@id": `${SITE_URL}/#company`,
      name: "Ocaklar Nakliyat",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      image: `${SITE_URL}/images/hero-truck.png`,
      description: DESCRIPTION,
      telephone: PHONE,
      areaServed: { "@type": "Country", name: "Türkiye" },
      priceRange: "₺₺",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE,
        contactType: "customer service",
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ocaklar Nakliyat",
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#company` },
    },
  ],
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  applicationName: "Ocaklar Nakliyat",
  verification: {
    google: 'ef0908edca2bf174',
  },
  alternates: {
    canonical: '/',
  },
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
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Ocaklar Nakliyat',
    locale: 'tr_TR',
    type: 'website',
    images: [{ url: "/images/hero-truck.png", alt: "Ocaklar Nakliyat nakliye kamyonu" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/hero-truck.png"],
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <body className={`font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
