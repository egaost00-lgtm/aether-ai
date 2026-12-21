import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";

const statusStyle = {
  Live: "border-emerald-300/20 bg-emerald-400/10 text-emerald-300",
  Completed: "border-white/15 bg-white/5 text-gray-200",
  "In Development": "border-amber-300/20 bg-amber-400/10 text-amber-200",
};

type Project = {
  title: string;
  category: string;
  description: string;
  useCase: string;
  image: string;
  status: keyof typeof statusStyle;
  tags: string[];
  productUrl?: string;
  github?: string;
};

const flagship: Project = {
  title: "Aether AI Council",
  category: "AI Applications & Agents",
  description:
    "Ask one question and watch five AI agents research it, challenge each other’s assumptions and work towards a shared answer.",
  useCase: "A research assistant that compares proposals and flags questions for your team to review.",
  image: "/aether-ai-council.png",
  status: "Live",
  tags: ["Next.js", "Agentic AI", "Groq", "GPT-OSS 120B"],
  productUrl: "https://ai.aetheraisolutions.in",
};

const projects: Project[] = [
  {
    title: "GharBuddy",
    category: "Web Apps · Home Services",
    description: "Customers select their location, search for household help or repairs and choose between booking a service and requesting instant help.",
    useCase: "A booking site that routes customers to local providers and separates urgent requests from scheduled visits.",
    image: "/gharbuddy.png",
    status: "Live",
    tags: ["Local search", "Bookings", "Instant help"],
    productUrl: "https://gharbuddy.aetheraisolutions.in/",
  },
  {
    title: "BharatRail AI",
    category: "AI Applications · Travel",
    description: "Travellers can search train routes, track trains, check PNR status and ask an AI copilot about tickets and journey planning.",
    useCase: "A travel assistant that combines booking updates with answers to common passenger questions.",
    image: "/bharatrail-ai.png",
    status: "Live",
    tags: ["Train tracking", "PNR status", "AI Copilot"],
    productUrl: "https://bharatrail-ai.vercel.app/",
  },
  {
    title: "ExamAI",
    category: "Product Development · Education",
    description: "Students practise individual questions and take mock tests to prepare for competitive exams.",
    useCase: "A branded practice platform for a school or coaching centre.",
    image: "/examai.png",
    status: "Live",
    tags: ["Next.js", "AI", "Education"],
    productUrl: "https://exam-ai-amber.vercel.app/",
  },
  {
    title: "AURACARE",
    category: "Web Apps · Healthcare",
    description: "A patient interface that helps people prepare for consultations and find appointment information.",
    useCase: "A clinic portal with appointment requests and pre-visit checklists.",
    image: "/auracare.png",
    status: "Completed",
    tags: ["Next.js", "AI", "Healthcare"],
    github: "https://github.com/egaost00-lgtm/auracare",
  },
  {
    title: "AI Marketing Studio",
    category: "Business Automation · Marketing",
    description: "A product concept for creating ads, social campaigns and branded content with AI.",
    useCase: "A workflow that turns one campaign brief into drafts for several channels.",
    image: "/marketing.jpg",
    status: "In Development",
    tags: ["AI", "SaaS", "Automation"],
    github: "https://github.com/egaost00-lgtm/aether-ai",
  },
  {
    title: "The Pulse",
    category: "Web Apps · News & Media",
    description: "Readers can follow headlines, live broadcasts and breaking news in one place.",
    useCase: "An industry dashboard that brings together news and video from several sources.",
    image: "/the-pulse.png",
    status: "Live",
    tags: ["Next.js", "News API", "YouTube API"],
    productUrl: "https://the-pulse-olive.vercel.app",
  },
  {
    title: "StreamFlix AI",
    category: "AI Applications · Entertainment",
    description: "Viewers get AI movie recommendations and browse a catalogue that adapts to their screen.",
    useCase: "A recommendation tool that helps shoppers explore a large product catalogue.",
    image: "/streamflix.png",
    status: "Live",
    tags: ["Next.js", "Tailwind", "AI"],
    productUrl: "https://streamflix.aetheraisolutions.in",
    github: "https://github.com/egaost00-lgtm/streamflix-ai",
  },
  {
    title: "Network Security Assessment",
    category: "Security · Lab Case Study",
    description: "An authorised lab assessment documenting network traffic, security findings and recommended fixes.",
    useCase: "A security review that gives your IT team a prioritised list of improvements.",
    image: "/network-security.png",
    status: "Completed",
    tags: ["Kali Linux", "Nmap", "Wireshark"],
    github: "https://github.com/egaost00-lgtm/network-security-assessment",
  },
  {
    title: "BharatPlay",
    category: "Cloud Deployment · Media",
    description: "A responsive viewing platform with AI-assisted content discovery, deployed on AWS Amplify.",
    useCase: "A searchable video library for training courses or member content.",
    image: "/bharatplay.png",
    status: "Live",
    tags: ["Next.js", "AI", "AWS Amplify"],
    productUrl: "https://bharatplay.aetheraisolutions.in",
    github: "https://github.com/egaost00-lgtm/bharatplay",
  },
];

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const glass = "rounded-[30px] border border-white/[0.14] bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors " + focus;
const primary = button + " bg-amber-300 text-black hover:bg-amber-200";
const secondary = button + " border border-white/20 bg-white/5 text-white hover:border-amber-200/60 hover:text-amber-200";

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { title, category, description, image, status, tags, productUrl, github, useCase } = project;
  return (
    <article className={`${glass} group relative isolate min-w-0 overflow-hidden transition-colors duration-300 hover:border-amber-200/40 hover:bg-white/[0.075] focus-within:border-amber-200/50 ${featured ? "grid items-center lg:grid-cols-[1.15fr_1fr]" : "flex h-full flex-col"}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-amber-300/[0.07] via-transparent to-emerald-200/[0.035]" />
      <div className={featured ? "p-4 pb-0 sm:p-7 sm:pb-0 lg:p-8 lg:pr-0" : "p-4 pb-0"}>
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#08090b] shadow-xl">
          <Image
            src={image}
            alt={title + " preview"}
            fill
            sizes={featured
              ? "(min-width: 1280px) 630px, (min-width: 1024px) 50vw, 95vw"
              : "(min-width: 1280px) 570px, (min-width: 768px) 48vw, 94vw"}
            className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]"
          />
        </div>
      </div>

      <div className={`flex min-w-0 flex-1 flex-col p-5 ${featured ? "sm:p-9 lg:p-10" : "sm:p-7"}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium leading-5 tracking-wide text-amber-200">
            {featured ? "Flagship product · " : ""}{category}
          </span>
          <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${statusStyle[status]}`}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            {status}
          </span>
        </div>
        <h3 className={`font-bold tracking-tight ${featured ? "text-3xl sm:text-5xl" : "text-2xl"}`}>{title}</h3>
        <p className="mt-3 leading-7 text-gray-300">{description}</p>
        <div className="mt-5 grow border-l-2 border-amber-300/40 pl-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-200">What we could build for you</p>
          <p className="mt-2 text-sm leading-6 text-gray-200">{useCase}</p>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies and topics">
          {tags.map(tag => (
            <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">{tag}</li>
          ))}
        </ul>
        {(productUrl || github) && <div className="mt-6 flex flex-wrap items-center gap-3">
          {productUrl && (
            <a href={productUrl} target="_blank" rel="noopener noreferrer" className={primary}>
              {featured ? "Try Aether AI Council" : "Open product"}
              <span className="sr-only">{featured ? "" : " for " + title} (opens in a new tab)</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={secondary}>
              <Code2 size={17} aria-hidden="true" /> GitHub
              <span className="sr-only"> for {title} (opens in a new tab)</span>
            </a>
          )}
        </div>}
        <Link
          href={{ pathname: "/", query: { project: title }, hash: "contact" }}
          className={`mt-3 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-semibold text-amber-200 underline-offset-4 hover:underline ${focus}`}
        >
          Discuss a similar project<span className="sr-only"> to {title}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className={`grid gap-6 md:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map(project => <ProjectCard key={project.title} project={project} />)}
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_25%,rgba(251,191,36,0.06),transparent_50%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-amber-300">Selected work</p>
          <h2 id="portfolio-heading" className="text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl">
            Explore our{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
              projects
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Try a live product, explore the code or see how a similar idea could work for your business.
          </p>
        </div>
        <ProjectCard project={flagship} featured />
        <div className="mt-6">
          <ProjectGrid items={projects.slice(0, 3)} />
        </div>
        {projects.length > 3 && (
          <details className="group mt-8">
            <summary className={`mx-auto flex min-h-12 w-fit cursor-pointer list-none items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold hover:bg-white/10 [&::-webkit-details-marker]:hidden ${focus}`}>
              <span className="group-open:hidden">Show {projects.length - 3} more projects</span>
              <span className="hidden group-open:inline">Show fewer projects</span>
              <span aria-hidden="true" className="text-xl leading-none text-amber-200 group-open:rotate-45">+</span>
            </summary>
            <div className="mt-8">
              <ProjectGrid items={projects.slice(3)} />
            </div>
          </details>
        )}
        <div className={`${glass} mt-14 flex flex-col items-start justify-between gap-6 p-6 md:p-10 lg:flex-row lg:items-center`}>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Have a different project in mind?</h3>
            <p className="mt-2 text-gray-300">Tell us who will use it and what they need to do.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/portfolio" className={secondary}>Full portfolio</Link>
            <Link href="/#contact" className={primary}>Start a project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
