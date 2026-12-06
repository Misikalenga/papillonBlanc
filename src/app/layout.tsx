import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { site } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${site.name} · Bar lounge · Liège`,
  description: site.description,
  openGraph: {
    title: `${site.name} · Bar lounge · Liège`,
    description: site.description,
    locale: "fr_BE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0607",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: site.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: "4000",
    addressLocality: "Liège",
    addressCountry: "BE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
