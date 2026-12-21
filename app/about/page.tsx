import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import {
  ArrowUpRight, BrainCircuit, CloudCog, Code2, Eye, Layers3,
  LayoutDashboard, ShieldCheck, Smartphone, Target, Workflow,
} from "lucide-react";

const title = "About Aether AI Solutions | Akash Rajpoot, Founder";
const description =
  "Meet Akash Rajpoot, founder of Aether AI Solutions in India. See how he builds custom software, SaaS platforms and AI agents with clients from planning to launch.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aetheraisolutions.in/about",
    siteName: "Aether AI Solutions",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Aether AI Solutions" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

const projects = [
  {
    name: "GharBuddy",
    category: "Home services",
    image: "/gharbuddy.png",
    alt: "GharBuddy home service search and booking options",
    href: "https://gharbuddy.aetheraisolutions.in/",
    description: "A homeowner can search by location, find a service and choose between a scheduled visit and an urgent request.",
  },
  {
    name: "BharatRail AI",
    category: "Rail travel",
    image: "/bharatrail-ai.png",
    alt: "BharatRail AI journey planner with station and travel date fields",
    href: "https://bharatrail-ai.vercel.app/",
    description: "Passengers can check train and PNR status, then ask the AI copilot to explain ticket terms or help plan a journey.",
  },
  {
    name: "Aether AI Council",
    category: "AI research",
    image: "/aether-ai-council.png",
    alt: "Aether AI Council workspace showing five AI agents",
    href: "https://ai.aetheraisolutions.in/",
    description: "Ask a question and follow five AI agents as they compare approaches, challenge assumptions and develop a shared answer.",
  },
];

const services = [
  { icon: Code2, name: "Websites & Web Apps", text: "Business websites, online shops, customer portals and booking systems.", plan: "custom-web-application", action: "Discuss a web app" },
  { icon: Smartphone, name: "Mobile App Development", text: "Apps for customers to manage bookings or staff to update jobs in the field.", plan: "mobile-application", action: "Discuss a mobile app" },
  { icon: BrainCircuit, name: "AI Applications & Agents", text: "Assistants that answer questions from your documents and flag cases for human review.", plan: "ai-agent-development", action: "Discuss an AI agent" },
  { icon: Workflow, name: "Business Automation", text: "Workflows that capture enquiries, update your CRM and schedule follow-ups.", plan: "ai-automation", action: "Discuss automation" },
  { icon: Layers3, name: "SaaS & Product Development", text: "First releases and subscription platforms with user accounts, roles and reporting.", plan: "launchpad-mvp", action: "Discuss an MVP" },
  { icon: LayoutDashboard, name: "Dashboards & Business Systems", text: "Reporting tools that bring sales, orders and operational data into one view.", plan: "business-dashboard", action: "Discuss a dashboard" },
];

const phases = [
  { icon: Target, title: "Define the first release", text: "We identify who will use the product and agree on the first task they should be able to complete." },
  { icon: BrainCircuit, title: "Explore the options", text: "Akash uses AI to compare approaches, then checks the trade-offs against your budget, tools and constraints." },
  { icon: Layers3, title: "Review the screens", text: "You walk through the main screens and decide what should change before development begins." },
  { icon: Code2, title: "Build a working version", text: "Akash connects the interface, database and APIs. You can try the main workflow and give feedback." },
  { icon: ShieldCheck, title: "Test the details", text: "AI helps draft test cases. Akash reviews the code, checks access permissions and tests what happens when a step fails." },
  { icon: CloudCog, title: "Launch and hand over", text: "We deploy the agreed release, walk through how to use it and confirm which updates or support are included." },
];

const wrap = "relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";
const section = wrap + " scroll-mt-24 py-12 sm:py-16 lg:py-20";
const eyebrow = "text-xs font-semibold uppercase leading-5 tracking-[0.21em] text-yellow-400";
const heading = "mt-4 text-balance text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl";
const body = "text-base leading-7 text-gray-300 sm:text-lg sm:leading-8";
const card = "rounded-[28px] border border-white/10 bg-white/[0.035] transition-colors duration-300 hover:border-yellow-500/35";
const gold = "bg-gradient-to-r from-yellow-200 via-amber-400 to-orange-400 bg-clip-text text-transparent";
const focus = "rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const textLink = focus + " inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-yellow-300 hover:text-yellow-100";
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const primary = button + " bg-yellow-400 text-black hover:bg-yellow-300";
const secondary = button + " border border-white/20 hover:border-yellow-400/60 hover:text-yellow-300";

function FounderMark() {
  const letters = "M70 222 L124 105 L178 222 M96 177 H153 M191 222 V105 H230 Q270 105 270 141 Q270 177 230 177 H191 M225 177 L276 222";
  return (
    <div className="group relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[32px] border border-yellow-500/20 bg-[#080808] shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(202,161,69,0.13),transparent_65%)]" />
      <svg viewBox="0 0 340 320" aria-hidden="true" className="relative mx-auto w-full max-w-[340px] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105">
        <defs>
          <linearGradient id="ar-metal" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFF5D5" /><stop offset="25%" stopColor="#D9B76C" />
            <stop offset="55%" stopColor="#F5DFA5" /><stop offset="100%" stopColor="#96702C" />
          </linearGradient>
          <linearGradient id="ar-depth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#775020" /><stop offset="100%" stopColor="#30200C" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="#D4AF37">
          <circle cx="170" cy="165" r="135" strokeOpacity=".12" />
          <circle cx="170" cy="165" r="119" strokeOpacity=".22" />
          <circle cx="170" cy="165" r="105" strokeOpacity=".08" />
          <path d="M170 24 V36 M170 294 V306 M29 165 H41 M299 165 H311" strokeOpacity=".5" />
          <path d="M145 270 H195" strokeWidth="2" strokeOpacity=".6" />
        </g>
        <g fill="none" strokeLinejoin="bevel">
          {[12, 10, 8, 6, 4, 2].map(depth => (
            <path key={depth} d={letters} transform={`translate(${depth}, ${depth})`} stroke="url(#ar-depth)" strokeWidth="17" />
          ))}
          <path d={letters} stroke="url(#ar-metal)" strokeWidth="15" />
          <path d="M63 222 L124 88 L185 222 M184 222 V98 H230 Q277 98 277 141" stroke="#FFF3C9" strokeOpacity=".45" />
        </g>
      </svg>
      <div className="relative border-t border-white/10 px-5 py-7 text-center">
        <p className="text-2xl font-black tracking-tight sm:text-3xl">Akash Rajpoot</p>
        <p className="mt-2 text-sm font-medium text-amber-200">Founder &amp; Proprietor</p>
        <p className="mt-2 text-sm text-gray-300">Aether AI Solutions · India</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-clip bg-[#050505] pb-16 text-white">
        <section id="founder" aria-labelledby="founder-heading" className={wrap + " scroll-mt-24 pb-12 pt-28 sm:pt-32 lg:pb-16"}>
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-yellow-500/[0.07] blur-[150px]" />
          <Link href="/" className={textLink}>← Back to home</Link>
          <div className="relative mt-7 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div className="min-w-0">
              <p className={eyebrow}>About Aether AI Solutions</p>
              <h1 id="founder-heading" className="mt-5 text-balance text-[clamp(2.35rem,5.2vw,4.75rem)] font-black leading-[1.07] tracking-[-0.05em]">
                Work directly with the engineer{" "}
                <span className={gold}>building your product.</span>
              </h1>
              <p className={body + " mt-6"}>
                I’m Akash Rajpoot, founder of Aether AI Solutions. I work with businesses in India and around the world to build web and mobile apps, SaaS platforms and AI tools.
              </p>
              <p className={body + " mt-4"}>
                From our first conversation through launch, I’m your point of contact. I use AI to explore ideas, write code and test features. I review the work and make the final engineering decisions.
              </p>
              <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
                <Link href="/#contact" className={primary}>Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <Link href="#work" className={secondary}>See what we build</Link>
              </div>
            </div>
            <FounderMark />
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {[
              ["Started building software", "2023"],
              ["Public launch", "2026"],
              ["Business structure", "Sole proprietorship"],
              ["Based in", "India"],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0 bg-[#0d0d0d] p-4 sm:p-6">
                <dt className="text-xs leading-5 text-gray-300 sm:text-sm">{label}</dt>
                <dd className="mt-2 break-words text-base font-bold text-amber-200 sm:text-xl">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" aria-labelledby="work-heading" className={section}>
          <p className={eyebrow}>Live products</p>
          <h2 id="work-heading" className={heading}>Three products you can try</h2>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {projects.map(project => (
              <article key={project.name} className={card + " flex min-w-0 flex-col p-4"}>
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1280px) 350px, (min-width: 1024px) 30vw, 90vw" className="object-contain" />
                </div>
                <div className="flex grow flex-col px-2 pb-1 pt-6">
                  <p className={eyebrow}>{project.category}</p>
                  <h3 className="mt-2 text-2xl font-bold">{project.name}</h3>
                  <p className="mt-3 grow leading-7 text-gray-300">{project.description}</p>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className={textLink + " mt-4 self-start"}>
                    Open {project.name}<span className="sr-only"> (opens in a new tab)</span><ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <Link href="/#portfolio" className={textLink + " mt-5"}>Explore all projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>

        <section id="engineering-framework" aria-labelledby="process-title" className={section}>
          <p className={eyebrow}>How we work</p>
          <h2 id="process-title" className={heading}>Human-led. <span className={gold}>AI-powered.</span></h2>
          <p className={body + " mt-5 max-w-3xl"}>
            Take a booking platform. Before writing code, we agree on what happens if two customers request the same slot. AI can suggest test cases. Akash checks that the system follows the rules you agreed on.
          </p>
          <ol className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {phases.map(({ icon: Icon, title: step, text }, index) => (
              <li key={step} className={card + " group p-6 sm:p-8"}>
                <div className="flex items-center justify-between text-yellow-400">
                  <Icon size={27} aria-hidden="true" />
                  <span aria-hidden="true" className="text-3xl font-bold text-amber-200/60">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{step}</h3>
                <p className="mt-3 leading-7 text-gray-300">{text}</p>
                <div className="mt-6 h-px w-10 bg-gradient-to-r from-yellow-300 to-amber-700 motion-safe:transition-all motion-safe:duration-500 group-hover:w-full" />
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="services-title" className={section}>
          <p className={eyebrow}>Our services</p>
          <h2 id="services-title" className={heading}>What would you like to build?</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, name, text, plan, action }) => (
              <article key={name} className={card + " flex flex-col p-6 sm:p-7"}>
                <Icon size={26} aria-hidden="true" className="text-yellow-400" />
                <h3 className="mt-5 text-xl font-bold">{name}</h3>
                <p className="mt-3 grow leading-7 text-gray-300">{text}</p>
                <Link href={`/?plan=${plan}#contact`} className={textLink + " mt-4 self-start"}>
                  {action}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-gray-300">
            Need help with existing software? Cloud deployment, maintenance, monitoring and security updates are also available.{" "}
            <Link href="/services" className={textLink}>View all services <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </p>
        </section>

        <section className={section + " grid gap-5 lg:grid-cols-2"} aria-label="Mission and vision">
          <article className={card + " p-7 sm:p-10"}>
            <Target size={30} className="mb-6 text-yellow-400" aria-hidden="true" />
            <p className={eyebrow}>Our mission</p>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Make everyday work simpler.</h2>
            <p className={body + " mt-4"}>We build software that helps people complete a task with fewer steps, from booking a visit to following up on a sales enquiry.</p>
          </article>
          <article className={card + " p-7 sm:p-10"}>
            <Eye size={30} className="mb-6 text-yellow-400" aria-hidden="true" />
            <p className={eyebrow}>Our vision</p>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Build lasting partnerships from India.</h2>
            <p className={body + " mt-4"}>We want businesses around the world to return to Aether as their needs change, from their first working product to the systems they rely on every day.</p>
          </article>
        </section>

        <section className={wrap + " pb-8 pt-8 sm:pb-16"}>
          <div className="rounded-[32px] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 via-white/[0.035] to-blue-500/[0.08] px-6 py-12 text-center sm:p-16">
            <h2 className="text-balance text-3xl font-black tracking-tight sm:text-5xl">What should your software do first?</h2>
            <p className={body + " mx-auto mt-5 max-w-xl"}>Tell Akash who will use it and what slows them down today. A few sentences are enough to start.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/#contact" className={primary}>Start your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link href="/#pricing" className={secondary}>Compare starting prices</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
