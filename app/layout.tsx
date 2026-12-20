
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

const siteTitle =
  "Aether AI Solutions | AI Products, B2B SaaS & Software Engineering";

const siteDescription =
  "Aether AI Solutions is an India-based technology business founded by Akash Rajpoot, specializing in AI-native software engineering, B2B SaaS products, intelligent automation, and digital product development.";

/* =========================================================
   GLOBAL SEO METADATA
========================================================= */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Aether AI Solutions",
  },

  description: siteDescription,

  applicationName: "Aether AI Solutions",

  keywords: [
    "Aether AI Solutions",
    "Akash Rajpoot",
    "Akash Rajpoot Founder",
    "Aether AI Solutions Founder",
    "AI Native Software Engineering",
    "AI Solutions India",
    "Artificial Intelligence",
    "B2B SaaS Development",
    "Full Stack Software Development",
    "AI Application Development",
    "AI Agent Development",
    "Enterprise Software",
    "Business Automation",
    "Digital Product Engineering",
    "Cloud Technology",
    "Cybersecurity Solutions",
    "Web Development",
  ],

  authors: [
    {
      name: "Aether AI Solutions",
      url: siteUrl,
    },
  ],

  creator: "Aether AI Solutions",
  publisher: "Aether AI Solutions",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Aether AI Solutions",
    title: siteTitle,
    description: siteDescription,

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aether AI Solutions — AI-Native Software Engineering",
      },
    ],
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

  icons: {
    icon: "/icon.png",
  },
};

/* =========================================================
   ORGANIZATION & FOUNDER STRUCTURED DATA
========================================================= */

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,

      name: "Aether AI Solutions",
      url: siteUrl,

      description: siteDescription,

      founder: {
        "@id": `${siteUrl}/about#founder`,
      },

      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },

      knowsAbout: [
        "Artificial Intelligence",
        "AI-Native Software Engineering",
        "Full-Stack Development",
        "B2B SaaS",
        "Multi-Agent AI Systems",
        "Business Automation",
        "Cloud Computing",
        "Cybersecurity",
        "Digital Product Development",
      ],
    },

    {
      "@type": "Person",
      "@id": `${siteUrl}/about#founder`,

      name: "Akash Rajpoot",

      url: `${siteUrl}/about#founder`,

      jobTitle: "Founder & Proprietor",

      description:
        "Akash Rajpoot is the founder of Aether AI Solutions, an AI-native software engineer and technology entrepreneur focused on intelligent software systems, B2B SaaS, full-stack engineering, and digital product innovation.",

      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },

      knowsAbout: [
        "Artificial Intelligence",
        "Software Engineering",
        "Full-Stack Development",
        "AI-Assisted Engineering",
        "B2B SaaS Development",
        "Multi-Agent AI Systems",
        "System Architecture",
        "Backend Engineering",
        "Frontend Engineering",
        "Cybersecurity",
        "Product Development",
      ],
    },

    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,

      name: "Aether AI Solutions",
      url: siteUrl,

      description: siteDescription,

      publisher: {
        "@id": `${siteUrl}/#organization`,
      },

      inLanguage: "en-IN",
    },
  ],
};

/* =========================================================
   ROOT APPLICATION LAYOUT
========================================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {children}

<SantaWidget />

</body>
    </html>
  );
}
