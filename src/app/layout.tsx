import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import type { ReactNode } from "react";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CartDrawer from "@/components/cart-drawer";
import { CartProvider } from "@/lib/cart";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#062a44" };

export const metadata: Metadata = {
  title: {
    default: "Pool Center USA — Pool Supplies, Chemicals, Equipment & Services",
    template: "%s | Pool Center USA",
  },
  description:
    "Shop America's best pool supplies: chlorine, shock, salt systems, pumps, filters, robotic cleaners, covers & floats. Free water testing in 120+ stores + pro installation & repair services.",
  keywords: ["pool supplies", "pool chemicals", "chlorine tablets", "pool shock", "pool pumps", "robotic pool cleaner", "salt system", "pool covers", "pool service", "water testing"],
  metadataBase: new URL(SITE_URL + "/"),
  openGraph: {
    type: "website",
    title: "Pool Center USA — Everything for Crystal-Clear Water",
    description: "Chemicals, equipment, cleaners & expert services. Free water testing + SAVE 15% with SPLASH15.",
    siteName: "Pool Center USA",
  },
  twitter: { card: "summary_large_image", title: "Pool Center USA", description: "Pool supplies, equipment & services — swim happy since 1998." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pool Center USA",
    description: "Pool supplies, chemicals, equipment and services with 120+ US stores.",
    telephone: "+1-800-555-0199",
    address: { "@type": "PostalAddress", addressLocality: "Phoenix", addressRegion: "AZ", addressCountry: "US" },
    sameAs: [],
  };
  return (
    <html lang="en" className={jakarta.className}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="overflow-x-clip antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-amber-400 focus:px-4 focus:py-2 focus:font-bold focus:text-[#041c33]">Skip to content</a>
        <CartProvider>
          <SiteHeader />
          <div id="main" tabIndex={-1} className="outline-none">{children}</div>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
