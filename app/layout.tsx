import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { business } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sunrisebyabeehas.example.com"),
  title: {
    default: "Sun Rise by Abeeha's Beauty Salon | Bridal Makeup & Beauty Salon in Vehari",
    template: "%s | Sun Rise by Abeeha's Beauty Salon"
  },
  description:
    "Premium beauty salon, bridal makeup studio, hair and skin clinic in Vehari. Book bridal makeup, party makeup, facials, hair treatments, nails and spa services.",
  keywords: [
    "beauty salon in Vehari",
    "bridal makeup in Vehari",
    "best salon in Vehari",
    "hair salon in Vehari",
    "bridal studio in Vehari",
    "makeup artist in Vehari"
  ],
  openGraph: {
    title: "Sun Rise by Abeeha's Beauty Salon",
    description: "Luxury Beauty & Bridal Studio in Vehari.",
    type: "website",
    locale: "en_PK",
    images: [business.heroImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: business.name,
    image: business.heroImage,
    telephone: business.phone,
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating,
      reviewCount: 31
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "20 First Street, near Zahid Center & TMA Office, G Block",
      addressLocality: "Vehari",
      postalCode: "61100",
      addressCountry: "PK"
    },
    areaServed: ["Vehari", "Punjab", "Pakistan"],
    description: "Luxury bridal makeup, hair, skin, nails and spa salon in Vehari."
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-body antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
