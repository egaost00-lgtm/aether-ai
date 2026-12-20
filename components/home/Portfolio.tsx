import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  status: "Live" | "Completed" | "In Development";
  tags: string[];
  productUrl?: string;
  github?: string;
};

const flagship: Project = {
  title: "Aether AI Council",
  category: "Multi-agent AI",
  description:
    "Ask one question and follow five AI agents as they research the problem, challenge each other’s assumptions and work towards a shared answer.",
  image: "/aether-ai-council.png",
  status: "Live",
  tags: ["Next.js", "Agentic AI", "Groq", "GPT-OSS 120B"],
  productUrl: "https://ai.aetheraisolutions.in",
};

const projects: Project[] = [
  {
    title: "StreamFlix AI",
    category: "Entertainment",
    description: "Discover movies with AI recommendations and explore titles in a catalogue that adapts to your screen.",
    image: "/streamflix.png",
    status: "Live",
    tags: ["Next.js", "Tailwind", "AI"],
    productUrl: "https://streamflix.aetheraisolutions.in",
    github: "https://github.com/egaost00-lgtm/streamflix-ai",
  },
  {
    title: "ExamAI",
    category: "Education",
    description: "Prepare for competitive exams with practice questions, mock tests.",
    image: "/examai.png",
    status: "Live",
    tags: ["Next.js", "AI", "Education"],
    productUrl: "https://exam-ai-amber.vercel.app/",
  },
  {
    title: "The Pulse",
    category: "News & media",
    description: "Follow breaking stories through curated headlines, live broadcasts and real-time news updates in one place.",
    image: "/the-pulse.png",
    status: "Live",
    tags: ["Next.js", "News API", "YouTube API"],
    productUrl: "https://the-pulse-olive.vercel.app",
  },
  {
    title: "BharatPlay",
    category: "Entertainment",
    description: "A viewing platform with AI-assisted content discovery, a responsive interface and deployment on AWS Amplify.",
    image: "/bharatplay.png",
    status: "Live",
    tags: ["Next.js", "AI", "AWS Amplify"],
    productUrl: "https://bharatplay.aetheraisolutions.in",
    github: "https://github.com/egaost00-lgtm/bharatplay",
  },
  {
    title: "AURACARE",
    category: "Healthcare",
    description: "A patient interface for getting help with appointments and preparing for consultations.",
    image: "/auracare.png",
    status: "Completed",
    tags: ["Next.js", "AI", "Healthcare"],
    github: "https://github.com/egaost00-lgtm/auracare",
  },
  {
    title: "AI Marketing Studio",
    category: "Marketing automation",
    description: "A product concept for marketing teams to create ads, social campaigns and branded content with AI.",
    image: "/marketing.jpg",
    status: "In Development",
    tags: ["AI", "SaaS", "Automation"],
    github: "https://github.com/egaost00-lgtm/aether-ai",
  },
  {
    title: "Network Security Assessment",
    category: "Cybersecurity",
    description: "An authorised lab assessment documenting network traffic, security findings and recommended fixes.",
    image: "/network-security.png",
    status: "Completed",
    tags: ["Kali Linux", "Nmap", "Wireshark"],
    github: "https://github.com/egaost00-lgtm/network-security-assessment",
  },
];

const statusStyle = {
  Live: "border-emerald-300/20 bg-emerald-400/10 text-emerald-300",
  Completed: "border-white/15 bg-white/5 text-gray-200",
  "In Development": "border-amber-300/20 bg-amber-400/10 text-amber-200",
};

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const glass = "rounded-[30px] border border-white/[0.14] bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors " + focus;
const primary = button + " bg-amber-300 text-black hover:bg-amber-200";
const secondary = button + " border border-white/20 bg-white/5 text-white hover:border-amber-200/60 hover:text-amber-200";

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { title, category, description, image, status, tags, productUrl, github } = project;
  return (
    <article
      className={`${glass} group relative isolate overflow-hidden transition-colors duration-300 hover:border-amber-200/40 hover:bg-white/[0.075] focus-within:border-amber-200/50 ${
        featured ? "grid items-center lg:grid-cols-[1.15fr_1fr]" : "flex h-full flex-col"
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-amber-300/[0.07] via-transparent to-emerald-200/[0.035]" />
      <div className={featured ? "p-4 pb-0 sm:p-7 sm:pb-0 lg:p-8 lg:pr-0" : "p-4 pb-0"}>
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#08090b] shadow-xl">
          <Image
            src={image}
            alt={title + " preview"}
            fill
            sizes={featured
              ? "(min-width: 1280px) 630px, (min-width: 1024px) 50vw, 95vw"
              : "(min-width: 1280px) 365px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 94vw"}
            className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]"
          />
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? "sm:p-9 lg:p-12" : "sm:p-7"}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium tracking-wide text-amber-200">
            {featured ? "Flagship product · " : ""}{category}
          </span>
          <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${statusStyle[status]}`}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            {status}
          </span>
        </div>
        <h3 className={`font-bold tracking-tight ${featured ? "text-3xl sm:text-5xl" : "text-2xl"}`}>{title}</h3>
        <p className="mt-4 grow leading-7 text-gray-300">{description}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies and topics">
          {tags.map(tag => (
            <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">{tag}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {productUrl && (
            <a href={productUrl} target="_blank" rel="noopener noreferrer" className={primary}>
              {featured ? "Open Aether AI Council" : "Open product"}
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
        </div>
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
            Built to impress.<br />
            <span className="bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
              Engineered to perform.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Explore our live products, from a council of five AI agents to tools for learning, entertainment and news.
          </p>
        </div>

        <ProjectCard project={flagship} featured />
        <div className="mt-6">
          <ProjectGrid items={projects.slice(0, 3)} />
        </div>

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

        <div className={`${glass} mt-14 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center md:p-10`}>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Have a project in mind?</h3>
            <p className="mt-2 text-gray-300">Tell us who it’s for and what you want them to be able to do.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/portfolio" className={secondary}>Full portfolio</Link>
            <Link href="/contact" className={primary}>Start a project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
