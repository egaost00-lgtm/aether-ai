
import type { Metadata } from "next";

import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/holiday/SeasonalHero";
import Trusted from "../components/home/Trusted";
import Services from "../components/home/Services";
import Portfolio from "../components/home/Portfolio";
import Process from "@/components/home/Process";
import Technologies from "@/components/home/Technologies";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import FAQ from "@/components/home/FAQ";
import Contact from "@/components/home/Contact";
import Footer from "@/components/home/Footer";
import Stats from "@/components/home/Stats";
import AetherAIChat from "@/components/AetherAIChat";

/* =========================================================
   HOMEPAGE SEO
========================================================= */

export const metadata: Metadata = {
  title: {
    absolute:
      "Aether AI Solutions | AI Products, B2B SaaS & Software Engineering",
  },

  description:
    "Aether AI Solutions, founded by Akash Rajpoot, is an India-based technology business focused on AI-native software engineering, B2B SaaS development, intelligent automation, and scalable digital products.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",

    url: "https://aetheraisolutions.in",

    siteName: "Aether AI Solutions",

    title:
      "Aether AI Solutions | AI-Native Software Engineering",

    description:
      "Human-led. AI-powered. Engineering-driven. We build intelligent software, B2B SaaS platforms, AI applications, and modern digital solutions.",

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

    title:
      "Aether AI Solutions | AI Products & B2B SaaS",

    description:
      "Building intelligent software through human vision, artificial intelligence, and modern engineering.",

    images: ["/og-image.png"],
  },
};

/* =========================================================
   HOMEPAGE COMPONENT
========================================================= */

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Trusted />
      <Services />
      <Portfolio />
      <Process />
      <Technologies />
      <Stats />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
      {/* <AetherAIChat /> */}
    </>
  );
}
