import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site-config";
import Navbar from "@/components/Navbar";
import RevealProvider from "@/components/RevealProvider";
import { MessageCircle } from "lucide-react";
const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});
const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});
const title = "Azemi Apartments | Banesa dhe Lokale me Qera në Gjilan";
const description =
  "Kërkoni banesa ose lokale me qera në Gjilan? Azemi Apartments ju ofron oferta të verifikuara, çmime konkurruese dhe shërbim të shpejtë e korrekt.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    locale: "sq_AL",
    type: "website",
    url: site.url,
  },
  twitter: { card: "summary_large_image", title, description },
};
const ld = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "RealEstateAgent"],
  name: site.name,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gjilan",
    postalCode: "60000",
    addressCountry: "XK",
  },
  sameAs: [site.facebook],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <Navbar />
        <RevealProvider />
        {children}
        <a
          href={site.whatsapp}
          aria-label="WhatsApp"
          className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-ink text-gold shadow-lg ring-1 ring-gold/40"
        >
          <MessageCircle size={20} />
        </a>
      </body>
    </html>
  );
}
