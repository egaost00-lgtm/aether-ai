import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Zap,
  BrainCircuit,
  Code2,
  CloudCog,
  Layers3,
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

/* =========================================================
   AETHER AI SOLUTIONS — ABOUT PAGE
========================================================= */


export const metadata: Metadata = {
  title: "About Us & Founder Akash Rajpoot",

  description:
    "Discover Aether AI Solutions, founded by Akash Rajpoot, an AI-native software engineer and technology entrepreneur building intelligent software, B2B SaaS platforms, and AI-powered digital products.",

  alternates: {
    canonical: "/about",
  },

  keywords: [
    "Akash Rajpoot",
    "Akash Rajpoot Founder",
    "Aether AI Solutions Founder",
    "Aether AI Solutions Owner",
    "Founder of Aether AI Solutions",
    "AI Native Software Engineer",
    "Technology Entrepreneur",
    "B2B SaaS Product Development",
    "AI Augmented Engineering",
    "Full Stack Software Engineering",
    "Aether AI Solutions India",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aetheraisolutions.in/about",
    siteName: "Aether AI Solutions",

    title:
      "About Aether AI Solutions | Founder Akash Rajpoot",

    description:
      "Meet Akash Rajpoot, Founder and Proprietor of Aether AI Solutions. Discover our AI-native engineering approach, technical expertise, and vision for intelligent software.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aether AI Solutions — Founder and Engineering Vision",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "About Aether AI Solutions | Akash Rajpoot",

    description:
      "Human-led. AI-powered. Engineering-driven. Discover the founder and engineering vision behind Aether AI Solutions.",

    images: ["/og-image.png"],
  },
};

const capabilities = [
  "Software Engineering",
  "Artificial Intelligence",
  "Cloud & DevOps",
  "Enterprise Technology",
  "SaaS Product Development",
  "Application Support",
];

const advantages: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Code2,
    title: "Engineering First",
    description:
      "We focus on clean architecture, maintainable code, performance, and technology choices that support real business requirements.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Driven Innovation",
    description:
      "We explore practical applications of artificial intelligence, automation, and modern APIs to create more capable digital systems.",
  },
  {
    icon: Zap,
    title: "Business-Focused Delivery",
    description:
      "We approach projects around the problem being solved, the users being served, and the outcomes the technology needs to support.",
  },
  {
    icon: Layers3,
    title: "Designed for Growth",
    description:
      "We build with scalability, usability, and long-term maintainability in mind, from early prototypes to evolving business platforms.",
  },
];

const divisions = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Custom websites, applications, business portals, APIs, and digital platforms.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "AI agents, generative AI applications, assistants, and automated workflows.",
  },
  {
    icon: CloudCog,
    title: "Cloud & DevOps",
    description:
      "Cloud deployment, infrastructure configuration, and application delivery workflows.",
  },
  {
    icon: Layers3,
    title: "SaaS & Enterprise Solutions",
    description:
      "Subscription platforms, business systems, dashboards, and integrations.",
  },
  {
    icon: ShieldCheck,
    title: "Technology Support",
    description:
      "Application maintenance, monitoring, improvements, and technical assistance.",
  },
];

/* =========================================================
   PAGE COMPONENT
========================================================= */

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <Navbar />

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative px-5 pb-20 pt-36 sm:px-6 sm:pt-44 lg:pb-28">

        {/* BACKGROUND GLOW */}

        <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-yellow-500/[0.06] blur-[160px]" />

        <div className="relative mx-auto max-w-7xl">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-yellow-400 transition hover:text-yellow-300"
          >
            ← Back to Home
          </Link>

          <div className="mt-12 max-w-5xl">

            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400 sm:text-sm">
              About Aether AI Solutions
            </p>

            <h1 className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[1.08] tracking-[-0.055em]">
              Engineering Software.
              <br />

              <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                Building Intelligence.
              </span>

              <br />
              Powering Growth.
            </h1>

            <p className="mt-8 max-w-3xl text-base leading-8 text-gray-400 sm:text-xl sm:leading-9">
              Aether AI Solutions is an India-based technology
              solutions business focused on custom software
              engineering, artificial intelligence, cloud
              technology, enterprise systems, and scalable
              digital products.
            </p>

            <p className="mt-5 max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">
              Our goal is to help startups, growing businesses,
              and organizations in India and international
              markets transform ideas and business challenges
              into practical technology solutions.
            </p>

            {/* HERO BUTTONS */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-400"
              >
                Discuss Your Project
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-yellow-500/50 hover:text-yellow-400"
              >
                Explore Our Work
                <ArrowUpRight size={18} />
              </Link>

            </div>

            {/* CAPABILITY STRIP */}

            <div className="mt-12 flex flex-wrap gap-2">
              {capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-yellow-500/15 bg-yellow-500/[0.045] px-4 py-2 text-xs font-medium text-yellow-200/80"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE
      ===================================================== */}

      <section className="relative px-5 py-20 sm:px-6 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* TEXT */}

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400 sm:text-sm">
              Who We Are
            </p>

            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
              A Technology Partner
              <br />
              <span className="text-yellow-400">
                for the Digital Era.
              </span>
            </h2>

            <p className="mt-8 text-base leading-8 text-gray-400 sm:text-lg">
              Aether AI Solutions brings together modern
              software development, artificial intelligence,
              automation, cloud technology, and product-focused
              design to address business and technology challenges.
            </p>

            <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
              We believe successful technology begins with
              understanding the problem. Our approach emphasizes
              clear requirements, thoughtful engineering,
              usable interfaces, and reliable delivery.
            </p>

            <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
              Whether the goal is launching a digital product,
              modernizing an application, integrating AI,
              or improving business workflows, we aim to
              create solutions that can evolve alongside
              the organizations using them.
            </p>

            {/* PRINCIPLES */}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              {[
                "Business-first thinking",
                "Modern engineering practices",
                "Practical AI adoption",
                "Long-term product mindset",
              ].map((principle) => (
                <div
                  key={principle}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-yellow-400"
                  />

                  <span className="text-sm font-medium text-white/80">
                    {principle}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PRODUCT VISUAL */}

          <div className="relative">

            <div className="absolute -inset-6 rounded-[50px] bg-yellow-500/[0.05] blur-3xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.035] p-4 sm:rounded-[40px]">

              <div className="relative aspect-[16/11] overflow-hidden rounded-[24px] border border-white/10 bg-[#0B0B0B] sm:rounded-[30px]">

                <Image
                  src="/streamflix.png"
                  alt="StreamFlix AI digital product developed by Aether AI Solutions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 sm:p-6">

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
                  Our Engineering Philosophy
                </p>

                <p className="mt-3 text-lg font-semibold text-white sm:text-xl">
                  Understand. Design. Engineer. Evolve.
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  We connect technology decisions to business
                  needs, focusing on practical solutions and
                  sustainable digital growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOUNDER & LEADERSHIP
      ===================================================== */}

      <section
        id="founder"
        aria-labelledby="founder-heading"
        className="relative px-5 py-20 sm:px-6 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400 sm:text-sm">
              Founder & Leadership
            </p>

            <h2
              id="founder-heading"
              className="mt-5 text-3xl font-black tracking-tight sm:text-5xl"
            >
              The Vision Behind
              <br />
              <span className="text-yellow-400">
                Aether AI Solutions.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
              Built on independent thinking, practical engineering,
              and a commitment to creating technology with purpose.
            </p>
          </div>

          <div className="relative mt-14 overflow-hidden rounded-[32px] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/[0.06] via-[#0A0A0A] to-[#050505] sm:rounded-[40px]">

            <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-yellow-500/[0.05] blur-[120px]" />

            <div className="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">

              {/* FOUNDER IDENTITY */}

         
              <div className="group relative min-w-0">

                <div className="relative isolate overflow-hidden rounded-[32px] border border-yellow-500/20 bg-[#080808] shadow-[0_25px_80px_rgba(0,0,0,0.45)]">

                  {/* AMBIENT LIGHTING */}

                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(202,161,69,0.13),transparent_65%)]" />

                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.035),transparent_40%)]" />

                  {/* CORPORATE HEADER */}

                  <div className="relative flex items-center justify-between gap-3 px-6 pt-7 sm:px-8">

                    <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/40 sm:text-[10px]">
                      Aether AI Solutions
                    </span>

                    <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-widest text-yellow-400/70">

                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />

                      Leadership

                    </span>

                  </div>

                  {/* 3D CORPORATE AR MONOGRAM */}

                  <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center px-6">

                    <svg
                      viewBox="0 0 340 340"
                      role="img"
                      aria-label="Akash Rajpoot metallic AR founder monogram"
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    >

                      <defs>

                        <linearGradient
                          id="ar-metal"
                          x1="0%"
                          y1="0%"
                          x2="80%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#FFF5D5" />
                          <stop offset="25%" stopColor="#D9B76C" />
                          <stop offset="55%" stopColor="#F5DFA5" />
                          <stop offset="100%" stopColor="#96702C" />
                        </linearGradient>

                        <linearGradient
                          id="ar-depth"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#775020" />
                          <stop offset="100%" stopColor="#30200C" />
                        </linearGradient>

                        <radialGradient id="ar-ambient">
                          <stop
                            offset="0%"
                            stopColor="#D4AF37"
                            stopOpacity="0.13"
                          />
                          <stop
                            offset="100%"
                            stopColor="#080808"
                            stopOpacity="0"
                          />
                        </radialGradient>

                      </defs>

                      {/* PRECISION RINGS */}

                      <circle
                        cx="170"
                        cy="165"
                        r="145"
                        fill="url(#ar-ambient)"
                      />

                      <circle
                        cx="170"
                        cy="165"
                        r="135"
                        fill="none"
                        stroke="#D4AF37"
                        strokeOpacity="0.08"
                      />

                      <circle
                        cx="170"
                        cy="165"
                        r="119"
                        fill="none"
                        stroke="#D4AF37"
                        strokeOpacity="0.15"
                      />

                      <circle
                        cx="170"
                        cy="165"
                        r="105"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.035"
                      />

                      {/* ENGINEERED DETAIL */}

                      <path
                        d="M170 24 V36 M170 294 V306 M29 165 H41 M299 165 H311"
                        stroke="#D4AF37"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />

                      {/* EXTRUDED METALLIC DEPTH */}

                      {[12, 10, 8, 6, 4, 2].map((depth) => (
                        <g
                          key={depth}
                          transform={`translate(${depth}, ${depth})`}
                          fill="none"
                          stroke="url(#ar-depth)"
                          strokeWidth="17"
                          strokeLinejoin="bevel"
                        >
                          <path d="M70 222 L124 105 L178 222 M96 177 H153" />

                          <path d="M191 222 V105 H230 Q270 105 270 141 Q270 177 230 177 H191 M225 177 L276 222" />
                        </g>
                      ))}

                      {/* FRONT METALLIC SURFACE */}

                      <g
                        fill="none"
                        stroke="url(#ar-metal)"
                        strokeWidth="15"
                        strokeLinejoin="bevel"
                      >
                        <path d="M70 222 L124 105 L178 222 M96 177 H153" />

                        <path d="M191 222 V105 H230 Q270 105 270 141 Q270 177 230 177 H191 M225 177 L276 222" />
                      </g>

                      {/* METALLIC EDGE HIGHLIGHTS */}

                      <g
                        fill="none"
                        stroke="#FFF3C9"
                        strokeWidth="1"
                        strokeOpacity="0.45"
                      >
                        <path d="M63 222 L124 88 L185 222" />

                        <path d="M184 222 V98 H230 Q277 98 277 141" />
                      </g>

                      <path
                        d="M145 270 H195"
                        stroke="#D4AF37"
                        strokeWidth="2"
                        strokeOpacity="0.6"
                      />

                    </svg>

                  </div>

                  {/* FOUNDER INFORMATION */}

                  <div className="relative border-t border-white/[0.07] px-6 pb-8 pt-7 text-center sm:px-8">

                    <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-yellow-400/80">
                      Founder & Leadership
                    </p>

                    <h3 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
                      Akash Rajpoot
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#D4AF76]">
                      Founder & Proprietor
                    </p>

                    <p className="mt-4 text-[10px] font-medium uppercase leading-6 tracking-[0.15em] text-gray-500">
                      AI · Engineering · Product Leadership
                    </p>

                    <div className="mx-auto mt-6 h-px w-12 bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent" />

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-500">
                      Aether AI Solutions
                    </p>

                  </div>

                </div>

              </div>


              {/* FOUNDER BIOGRAPHY */}

            
              <div className="min-w-0">

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
                  Founder · Engineer · Entrepreneur
                </p>

                <h3 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
                  Akash Rajpoot
                </h3>

                <p className="mt-3 text-lg font-semibold text-yellow-400">
                  Founder & Proprietor, Aether AI Solutions
                </p>

                <p className="mt-2 text-sm font-medium text-gray-300 sm:text-base">
                  AI-Native Software Engineer & Technology Entrepreneur
                </p>

                <div className="my-8 h-px bg-gradient-to-r from-yellow-500/40 via-white/10 to-transparent" />

                <h4 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Engineering the future of
                  <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                    {" "}intelligent software.
                  </span>
                </h4>

                <p className="mt-7 text-base leading-8 text-gray-400 sm:text-lg">
                  Akash Rajpoot is the founder of Aether AI Solutions,
                  an independent technology business focused on
                  intelligent software engineering, B2B SaaS,
                  and digital product innovation.
                </p>

                <p className="mt-5 text-base leading-8 text-gray-400 sm:text-lg">
                  His work spans multi-agent AI systems,
                  enterprise software, cybersecurity, intelligent
                  automation, digital marketplaces, and immersive
                  3D platforms. He combines full-stack development
                  with AI-augmented engineering to transform
                  complex ideas into functional software products.
                </p>

                <p className="mt-5 text-base leading-8 text-gray-400 sm:text-lg">
                  Beginning his product engineering journey in
                  2023 and publicly launching Aether AI Solutions
                  in 2026, he leads the company's technical
                  direction, product strategy, system architecture,
                  and development initiatives.
                </p>

                <p className="mt-5 text-base leading-8 text-gray-400 sm:text-lg">
                  His vision is to build a new generation of
                  software where human creativity, artificial
                  intelligence, and disciplined engineering work
                  together to solve real-world business challenges.
                </p>

                {/* FOUNDER FOCUS */}

                <div className="mt-8 grid grid-cols-2 gap-3">

                  {[
                    {
                      value: "2023",
                      label: "Engineering Journey",
                    },
                    {
                      value: "2026",
                      label: "Public Launch",
                    },
                    {
                      value: "AI-Native",
                      label: "Development Approach",
                    },
                    {
                      value: "B2B & SaaS",
                      label: "Product Focus",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
                    >
                      <p className="text-lg font-black tracking-tight text-yellow-400 sm:text-2xl">
                        {item.value}
                      </p>

                      <p className="mt-2 text-xs leading-5 text-gray-400">
                        {item.label}
                      </p>
                    </div>
                  ))}

                </div>



                {/* ENGINEERING PHILOSOPHY */}

                <div className="relative mt-8 overflow-hidden rounded-[24px] border border-yellow-500/20 bg-yellow-500/[0.035] p-6 sm:p-7">

                  <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-yellow-300 to-amber-700" />

                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-yellow-400">
                    The Engineering Philosophy
                  </p>

                  <p className="mt-4 text-xl font-bold leading-relaxed text-white sm:text-2xl">
                    Human imagination.
                    <br />
                    Artificial intelligence.
                    <br />
                    <span className="text-yellow-400">
                      Real-world engineering.
                    </span>
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    AI is not simply a feature in our products.
                    It is part of how we research, design,
                    develop, test, and improve software,
                    guided by human judgment and engineering
                    decisions.
                  </p>

                </div>

                {/* CORE EXPERTISE */}

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {[
                    {
                      icon: BrainCircuit,
                      title: "AI-Native Engineering",
                    },
                    {
                      icon: Code2,
                      title: "Full-Stack Architecture",
                    },
                    {
                      icon: Layers3,
                      title: "B2B SaaS Products",
                    },
                    {
                      icon: Zap,
                      title: "Intelligent Automation",
                    },
                    {
                      icon: CloudCog,
                      title: "Cloud & Infrastructure",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Cybersecurity Systems",
                    },
                  ].map((skill) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={skill.title}
                        className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:border-yellow-500/30 hover:bg-yellow-500/[0.045]"
                      >
                        <Icon
                          size={20}
                          className="shrink-0 text-yellow-400 transition-transform duration-300 group-hover:scale-110"
                        />

                        <span className="text-sm font-medium text-gray-200">
                          {skill.title}
                        </span>
                      </div>
                    );
                  })}

                </div>

                <Link
                  href="/portfolio"
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/[0.06] px-6 py-3 text-sm font-semibold text-yellow-400 transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-500 hover:text-black"
                >
                  Explore Our Engineering Portfolio
                  <ArrowUpRight size={17} />
                </Link>

              </div>
            </div>



            {/* COMPANY INFORMATION */}

            <div className="relative grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">

              {[
                {
                  label: "Engineering Journey",
                  value: "Since 2023",
                },
                {
                  label: "Public Launch",
                  value: "2026",
                },
                {
                  label: "Business Structure",
                  value: "Sole Proprietorship",
                },
                {
                  label: "Country of Origin",
                  value: "India",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border-b border-r border-white/10 p-6 sm:p-8"
                >

                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-3 text-lg font-bold text-white sm:text-xl">
                    {item.value}
                  </p>

                </div>
              ))}

            </div>
          </div>
        </div>
      </section>



      {/* =====================================================
          AI-NATIVE ENGINEERING FRAMEWORK
      ===================================================== */}

      <section
        id="engineering-framework"
        className="relative px-5 py-20 sm:px-6 lg:py-28"
      >

        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-500/[0.035] blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* SECTION HEADER */}

          <div className="mx-auto max-w-4xl text-center">

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              The Aether Engineering Framework
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">

              Human-led. AI-powered.

              <br />

              <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                Engineering-driven.
              </span>

            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">

              We combine human creativity, technical judgment,
              and artificial intelligence throughout the software
              development lifecycle, transforming ideas into
              functional and evolving digital products.

            </p>

          </div>

          {/* ENGINEERING PHASES */}

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[
              {
                number: "01",
                icon: Target,
                title: "Vision & Product Strategy",
                description:
                  "Identify real-world problems, define business requirements, establish product objectives, and determine the right technology direction.",
                tags: [
                  "Problem Discovery",
                  "Product Planning",
                  "Business Logic",
                ],
              },
              {
                number: "02",
                icon: BrainCircuit,
                title: "AI-Augmented Research",
                description:
                  "Use artificial intelligence to accelerate technical research, explore solution alternatives, evaluate technologies, and refine product concepts.",
                tags: [
                  "AI Research",
                  "Technical Analysis",
                  "Solution Discovery",
                ],
              },
              {
                number: "03",
                icon: Layers3,
                title: "System Architecture",
                description:
                  "Design the application structure, user experience, database models, APIs, authentication, and infrastructure around product requirements.",
                tags: [
                  "UI/UX",
                  "Database Design",
                  "API Architecture",
                ],
              },
              {
                number: "04",
                icon: Code2,
                title: "AI-Assisted Engineering",
                description:
                  "Combine human engineering decisions with AI-assisted coding, debugging, frontend development, backend integration, and intelligent automation.",
                tags: [
                  "Frontend",
                  "Backend",
                  "AI Integration",
                ],
              },
              {
                number: "05",
                icon: ShieldCheck,
                title: "Testing & Security",
                description:
                  "Review generated code, test application behavior, validate access controls, identify defects, and improve reliability before release.",
                tags: [
                  "Code Review",
                  "Security",
                  "Quality Assurance",
                ],
              },
              {
                number: "06",
                icon: CloudCog,
                title: "Deployment & Evolution",
                description:
                  "Deploy applications, configure infrastructure, evaluate real-world behavior, and continuously improve products through iterative development.",
                tags: [
                  "Cloud Deployment",
                  "Performance",
                  "Continuous Improvement",
                ],
              },
            ].map((phase) => {

              const Icon = phase.icon;

              return (

                <article
                  key={phase.number}
                  className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-white/[0.045] to-[#080808] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/40 hover:shadow-[0_15px_60px_rgba(234,179,8,0.07)] sm:p-8"
                >

                  <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-yellow-500/[0.04] blur-3xl transition duration-500 group-hover:bg-yellow-500/10" />

                  <div className="relative flex items-center justify-between">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.08] text-yellow-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-yellow-500 group-hover:text-black">

                      <Icon size={29} />

                    </div>

                    <span className="text-5xl font-black tracking-tighter text-yellow-500/15 transition-colors duration-500 group-hover:text-yellow-500/35">
                      {phase.number}
                    </span>

                  </div>

                  <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.25em] text-yellow-400">
                    Engineering Phase {phase.number}
                  </p>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {phase.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
                    {phase.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">

                    {phase.tags.map((tag) => (

                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10px] font-medium text-gray-400"
                      >
                        {tag}
                      </span>

                    ))}

                  </div>

                  <div className="mt-8 h-[2px] w-10 rounded-full bg-gradient-to-r from-yellow-300 to-amber-700 transition-all duration-500 group-hover:w-full" />

                </article>

              );

            })}

          </div>

          {/* HUMAN + AI PHILOSOPHY */}

          <div className="relative mt-12 overflow-hidden rounded-[32px] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/[0.06] via-[#0A0A0A] to-[#050505] p-8 text-center sm:p-12">

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/[0.06] blur-[100px]" />

            <div className="relative">

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
                Our Engineering DNA
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">

                <div>

                  <Target
                    size={38}
                    className="mx-auto text-yellow-400"
                  />

                  <h3 className="mt-4 text-xl font-bold text-white">
                    Human Direction
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Vision · Judgment · Accountability
                  </p>

                </div>

                <span className="text-4xl font-light text-yellow-500/40">
                  ×
                </span>

                <div>

                  <BrainCircuit
                    size={38}
                    className="mx-auto text-yellow-400"
                  />

                  <h3 className="mt-4 text-xl font-bold text-white">
                    AI Capability
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Research · Assistance · Acceleration
                  </p>

                </div>

              </div>

              <div className="mx-auto my-9 h-px max-w-lg bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

              <h3 className="text-2xl font-black tracking-tight text-white sm:text-4xl">
                Intelligence With
                <span className="text-yellow-400">
                  {" "}Purpose.
                </span>
              </h3>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">

                Artificial intelligence accelerates our
                engineering workflow. Human judgment guides
                architecture, implementation, validation,
                security, and product decisions.

              </p>

            </div>

          </div>

        </div>

      </section>


    

      {/* =====================================================
          MISSION & VISION
      ===================================================== */}

      <section className="px-5 py-20 sm:px-6 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              Our Direction
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Mission & Vision
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
              Our ambition is to make modern technology
              accessible, useful, and valuable for businesses
              across industries and markets.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">

            {/* MISSION */}

            <article className="group rounded-[32px] border border-white/10 bg-white/[0.035] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/30 hover:bg-white/[0.055] sm:p-10">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-400">
                <Target size={30} />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
                Our Mission
              </p>

              <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                Engineer technology that solves real
                business problems.
              </h3>

              <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
                To help organizations use software engineering,
                artificial intelligence, cloud infrastructure,
                and digital innovation to improve operations,
                create better customer experiences, and
                develop scalable technology products.
              </p>
            </article>

            {/* VISION */}

            <article className="group rounded-[32px] border border-white/10 bg-white/[0.035] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/30 hover:bg-white/[0.055] sm:p-10">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-400">
                <Eye size={30} />
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
                Our Vision
              </p>

              <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                Build a globally trusted software
                and AI engineering company.
              </h3>

              <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
                To grow Aether AI Solutions into a technology
                partner recognized for practical innovation,
                dependable engineering, transparent
                collaboration, and digital solutions
                that create lasting business value.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY DIVISIONS
      ===================================================== */}

      <section className="px-5 py-20 sm:px-6 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              Our Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Built Around
              <br />
              <span className="text-yellow-400">
                Modern Technology.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
              Our service areas cover the technologies and
              engineering disciplines businesses need to
              create, operate, and improve digital systems.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {divisions.map((division) => {
              const Icon = division.icon;

              return (
                <article
                  key={division.title}
                  className="group rounded-[28px] border border-white/10 bg-white/[0.035] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/30 hover:bg-white/[0.055]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-500/15 bg-yellow-500/[0.07] text-yellow-400 transition duration-300 group-hover:scale-110">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {division.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {division.description}
                  </p>

                  <Link
                    href="/services"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 transition hover:gap-3"
                  >
                    Explore Services
                    <ArrowUpRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE AETHER
      ===================================================== */}

      <section className="px-5 py-20 sm:px-6 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
              Why Aether AI Solutions
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              More Than Code.
              <br />
              <span className="text-yellow-400">
                Technology With Purpose.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400 sm:text-lg">
              Our approach combines technical thinking,
              product design, and business understanding
              to create solutions that are useful,
              maintainable, and ready to evolve.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-[30px] border border-white/10 bg-white/[0.035] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/40 hover:bg-white/[0.055] hover:shadow-[0_0_50px_rgba(234,179,8,0.12)] sm:p-8"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-400 transition duration-500 group-hover:scale-110 group-hover:bg-yellow-500 group-hover:text-black">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-yellow-500 transition-all duration-500 group-hover:w-full" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="px-5 pb-28 pt-20 sm:px-6 lg:pt-28">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-[32px] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 via-white/[0.035] to-blue-500/[0.08] p-8 text-center sm:rounded-[40px] sm:p-16 lg:p-20">

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[120px]" />

            <div className="relative">

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
                Build With Aether
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-black sm:text-5xl lg:text-6xl">
                Let's Build Technology
                <span className="text-yellow-400">
                  {" "}
                  That Moves Your Business Forward.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                From custom software and AI automation to
                cloud technology and digital products,
                let's discuss how Aether AI Solutions
                can support your next project.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-yellow-400"
                >
                  Start Your Project
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 font-semibold text-white transition hover:border-yellow-500/50 hover:text-yellow-400"
                >
                  Explore Our Work
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
