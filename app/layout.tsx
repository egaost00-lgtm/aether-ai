import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SantaWidget from "./components/santa/SantaWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const siteUrl = "https://aetheraisolutions.in";
const brand = "Aether AI Solutions";
const siteTitle = "Aether AI Solutions | Custom Software, SaaS & AI Agents";
const siteDescription =
  "Work directly with founder Akash Rajpoot at Aether AI Solutions in India to build custom web and mobile apps, SaaS platforms, AI agents and business automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Aether AI Solutions" },
  description: siteDescription,
  applicationName: brand,
  authors: [{ name: brand, url: siteUrl }],
  creator: brand,
  publisher: brand,
  // Each page owns its canonical URL. Avoid pointing all pages at the homepage.
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: brand,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: brand }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <SantaWidget />
      </body>
    </html>
  );
}
