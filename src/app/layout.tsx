import type { Metadata, Viewport } from "next";
import { Barlow, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/data/site";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});
const condensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-condensed",
  display: "swap",
});

const title = "Sri Vari Group | Ready-Mix Concrete, Solid Blocks & Aggregates in Bengaluru";

// Only set for the static GitHub Pages preview; empty for the real site.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN ?? site.url),
  title: { default: title, template: "%s | Sri Vari Group" },
  description: site.description,
  // The preview duplicates the real site, so keep it out of search results.
  ...(isPreview ? { robots: { index: false, follow: false } } : {}),
  icons: { icon: `${base}/brand/mark.png`, apple: `${base}/brand/mark.png` },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title,
    description: site.description,
    images: [{ url: `${base}/images/hero-plant.webp`, width: 1920, height: 1080 }],
  },
  alternates: { canonical: `${base}/` },
};

export const viewport: Viewport = { themeColor: "#070d33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${condensed.variable}`}>
      <body className="min-h-dvh antialiased">
        <MotionProvider>
          <Header />
          <main className="pt-20">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
