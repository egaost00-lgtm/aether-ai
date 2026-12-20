import Link from "next/link";
import { ArrowUpRight, Code2, Mail } from "lucide-react";

const company = [
  ["About Aether", "/about"],
  ["Portfolio", "/portfolio"],
  ["Our process", "/#process"],
  ["FAQ", "/#faq"],
  ["Contact", "/contact"],
  ["Client portal", "/signup"],
] as const;

const services = [
  ["All services", "/services"],
  ["Software development", "/solutions/software-development"],
  ["AI agents & automation", "/ai-agents-pricing"],
  ["SaaS engineering", "/solutions/saas-engineering"],
  ["Cloud & DevOps", "/solutions/cloud-devops"],
  ["Enterprise IT", "/solutions/enterprise-it"],
  ["Managed IT", "/solutions/managed-it"],
] as const;

const products = [
  ["Aether AI Council", "https://ai.aetheraisolutions.in"],
  ["StreamFlix AI", "https://streamflix.aetheraisolutions.in"],
  ["ExamAI", "https://exam-ai-amber.vercel.app/"],
  ["The Pulse", "https://the-pulse-olive.vercel.app"],
  ["BharatPlay", "https://bharatplay.aetheraisolutions.in"],
] as const;

const policies = [
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["Refund Policy", "/refund"],
] as const;

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const linkStyle = "inline-flex min-h-10 items-center gap-1.5 rounded text-sm leading-5 text-gray-300 transition-colors hover:text-amber-200 " + focus;
const heading = "mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200";

function FooterLinks({ title, links }: {
  title: string;
  links: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h2 className={heading}>{title}</h2>
      <ul className="space-y-1">
        {links.map(([label, href]) => (
          <li key={href}>
            {href.startsWith("https://") ? (
              <a className={linkStyle} href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ArrowUpRight size={14} className="shrink-0 text-amber-200/80" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link className={linkStyle} href={href}>{label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate border-t border-white/10 bg-[#050505] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(251,191,36,0.055),transparent_65%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:py-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Have an idea?{" "}
              <span className="inline-block bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
                Let’s make it real.
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:shrink-0">
            <Link href="/#pricing" className={linkStyle}>View pricing</Link>
            <Link
              href="/contact"
              className={"group inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-200 " + focus}
            >
              Start your project
              <ArrowUpRight aria-hidden="true" size={17} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="grid gap-y-9 py-12 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-[1.5fr_0.85fr_1.1fr_1fr] lg:gap-x-8 lg:py-16">
          <div className="min-w-0 sm:col-span-3 lg:col-span-1">
            <Link href="/" aria-label="Aether AI Solutions home" className={"inline-flex items-center gap-3 rounded-full " + focus}>
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full border border-[#50e8df]/30 bg-[#50e8df]/10 text-lg font-bold text-[#50e8df]">A</span>
              <span className="text-lg font-semibold leading-tight tracking-tight">
                Aether AI
                <span className="mt-1 block text-[10px] font-medium tracking-[0.2em] text-gray-300">SOLUTIONS</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-300">
              Based in India, we build AI agents, custom software and SaaS products for businesses worldwide.
            </p>

            <address className="mt-4 not-italic">
              <a
                href="mailto:hello@aetheraisolutions.in?subject=Project%20Inquiry%20-%20Aether%20AI%20Solutions"
                className={linkStyle + " max-w-full"}
              >
                <Mail size={16} aria-hidden="true" className="shrink-0 text-amber-200" />
                <span className="min-w-0 break-words">hello@aetheraisolutions.in</span>
              </a>
            </address>
            <a
              href="https://github.com/egaost00-lgtm/streamflix-ai"
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              <Code2 size={16} aria-hidden="true" className="shrink-0 text-amber-200" />
              StreamFlix AI on GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <FooterLinks title="Company" links={company} />
          <FooterLinks title="Services" links={services} />
          <FooterLinks title="Live products" links={products} />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="leading-6 text-gray-400">
            © {new Date().getFullYear()} Aether AI Solutions. All rights reserved.
          </p>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-1">
            {policies.map(([label, href]) => (
              <Link key={href} className={linkStyle} href={href}>{label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
