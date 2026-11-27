import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { CookieConsent } from "@/components/site/CookieConsent";
import { ScrollProgressBar } from "@/components/site/ScrollEffects";
import { SanctuaryBackdrop } from "@/components/site/SanctuaryBackdrop";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://serenia.in"),
  title: {
    default: "Serenia Reiki Healing Centre | Calm Usui Reiki in Chennai & Worldwide",
    template: "%s | Serenia Reiki Healing Centre",
  },
  description:
    "Gentle, grounded Usui Reiki healing sessions in Adyar, Chennai and live distance sessions across time zones for stress relief, deeper sleep, and emotional clarity.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Serenia Reiki Healing Centre",
    title: "Serenia Reiki Healing Centre | Usui Reiki in Chennai & Distance Healing",
    description:
      "Calm your nervous system and restore quiet balance at Serenia, founded in 2026 by Dr. Merlet Mershisha, Certified Usui Reiki Master Teacher.",
    images: [{ url: "/images/hero-sanctuary.jpg", width: 1200, height: 675 }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Serenia Reiki Healing Centre",
  description:
    "Usui Reiki healing sessions in Adyar, Chennai and live distance Reiki across time zones.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "14, 2nd Crescent Park Road, Gandhi Nagar, Adyar",
    addressLocality: "Chennai",
    addressRegion: "TN",
    postalCode: "600020",
    addressCountry: "IN",
  },
  areaServed: ["Chennai", "Worldwide (Distance Reiki)"],
  openingHours: "Mo-Fr 09:30-18:30, Sa 10:00-16:00",
  priceRange: "₹1800 - ₹3800",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={dmSans.variable}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col bg-background text-ink antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <LanguageProvider>
          <SanctuaryBackdrop />
          <ScrollProgressBar />
          <div className="relative z-10 flex min-h-screen flex-col">
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>
            <Footer />
          </div>
          <FloatingWhatsApp />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
