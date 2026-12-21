import type { Metadata } from "next";
import type { ReactNode } from "react";

const contactUrl = "https://aetheraisolutions.in/contact";
const brand = "Aether AI Solutions";

const title = "Contact Aether AI Solutions | Discuss Your Project";

const description =
  "Contact Akash Rajpoot, founder of Aether AI Solutions, to discuss custom software, websites, mobile apps, AI agents, SaaS development and business automation.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: contactUrl,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: contactUrl,
    siteName: brand,
    title,
    description,

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Aether AI Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}