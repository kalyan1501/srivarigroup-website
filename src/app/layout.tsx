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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Sri Vari Group" },
  description: site.description,
  icons: { icon: "/brand/mark.png", apple: "/brand/mark.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title,
    description: site.description,
    images: [{ url: "/images/hero-plant.webp", width: 1920, height: 1080 }],
  },
  alternates: { canonical: "/" },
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
