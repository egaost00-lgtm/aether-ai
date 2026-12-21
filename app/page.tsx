import type { Metadata } from "next";

import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/holiday/SeasonalHero";
import Trusted from "../components/home/Trusted";
import Services from "../components/home/Services";
import Portfolio from "../components/home/Portfolio";
import Process from "@/components/home/Process";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import FAQ from "@/components/home/FAQ";
import Contact from "@/components/home/Contact";
import Footer from "@/components/home/Footer";

const home = "https://aetheraisolutions.in/";
const brand = "Aether AI Solutions";
const title = "Aether AI Solutions | Custom Software, SaaS & AI Agents";
const description =
  "Work directly with founder Akash Rajpoot at Aether AI Solutions in India to build custom web and mobile apps, SaaS platforms, AI agents and business automation.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: home },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: home,
    siteName: brand,
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: brand }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

const organizationId = home + "#organization";
const founderId = home + "about#founder";
const websiteId = home + "#website";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: brand,
      url: home,
      description,
      email: "hello@aetheraisolutions.in",
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      founder: { "@id": founderId },
      knowsAbout: [
        "Custom software development",
        "Web and mobile applications",
        "AI agents",
        "B2B SaaS development",
        "Business automation",
        "Business dashboards",
        "Cloud deployment",
      ],
    },
    {
      "@type": "Person",
      "@id": founderId,
      name: "Akash Rajpoot",
      url: founderId,
      jobTitle: "Founder & Proprietor",
      worksFor: { "@id": organizationId },
      knowsAbout: ["Full-stack software development", "AI agents", "SaaS", "Workflow automation"],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: brand,
      url: home,
      description,
      publisher: { "@id": organizationId },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": home + "#webpage",
      url: home,
      name: title,
      description,
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      inLanguage: "en-IN",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main>
        <Hero />
        <Services />

        <Portfolio />
        <Stats />

        <Process />
        <Pricing />
        <Testimonials />

        <Trusted />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
