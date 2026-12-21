import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Layers3,
  LayoutDashboard,
  Smartphone,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Websites & Web Apps",
    description:
      "Give customers a place to browse your services, book appointments or track orders from their browser.",
    tags: ["Business websites", "Booking systems", "Customer portals"],
    href: "/solutions/software-development",
    action: "Explore custom software",
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Mobile App Development",
    description:
      "Let customers manage bookings on their phones or give field teams an app to update jobs while on site.",
    tags: ["iOS", "Android", "Push notifications"],
    href: "/contact",
    action: "Discuss a mobile app",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "AI Applications & Agents",
    description:
      "Build an assistant that answers questions using your business documents and passes complex requests to a person.",
    tags: ["AI assistants", "WhatsApp", "Document search"],
    href: "/ai-agents-pricing",
    action: "View AI agent pricing",
  },
  {
    icon: Workflow,
    number: "04",
    title: "Business Automation",
    description:
      "Turn each website enquiry into a CRM record, assign it to the right person and schedule a follow-up automatically.",
    tags: ["Lead routing", "Approvals", "API integrations"],
    href: "/solutions/enterprise-it",
    action: "Explore automated workflows",
  },
  {
    icon: Layers3,
    number: "05",
    title: "SaaS & Product Development",
    description:
      "Launch a first version for early customers, then add features such as subscription billing and separate workspaces for each client.",
    tags: ["MVPs", "Subscriptions", "User roles"],
    href: "/solutions/saas-engineering",
    action: "Explore SaaS development",
  },
  {
    icon: LayoutDashboard,
    number: "06",
    title: "Dashboards & Business Systems",
    description:
      "Bring sales, inventory and orders into one dashboard so your team can spot delays without comparing spreadsheets.",
    tags: ["Analytics", "CRM & ERP", "Internal tools"],
    href: "/solutions/enterprise-it",
    action: "Explore business systems",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative scroll-mt-24 overflow-hidden bg-[#050505] py-20 text-white sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-orange-500/[0.05] via-white/[0.015] to-green-500/[0.05] blur-[170px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-yellow-400 sm:text-sm">
            Our services
          </p>
          <h2 id="services-title" className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-7xl">
            What do you want{" "}
            <span className="inline-block bg-gradient-to-r from-orange-400 via-white to-green-400 bg-clip-text pb-1 text-transparent">
              to build?
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            You work directly with Akash Rajpoot, founder of Aether AI Solutions,
            to decide what to build first and what can wait until after launch.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.055] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl transition-all duration-500 focus-within:border-white/40 hover:border-white/25 hover:bg-white/[0.085] hover:shadow-[0_25px_70px_rgba(255,255,255,0.07)] motion-safe:hover:-translate-y-2 motion-reduce:transition-none sm:p-8"
              >
                <div aria-hidden="true" className="pointer-events-none absolute -inset-y-full -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 blur-md transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-gradient-to-br from-orange-500/20 via-white/5 to-green-500/20 opacity-0 blur-3xl transition duration-700 group-hover:opacity-100" />
                <span aria-hidden="true" className="absolute right-7 top-7 text-sm font-medium text-white/55 transition group-hover:text-white/80">
                  {service.number}
                </span>
                <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.15] bg-white/[0.07] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl transition-all duration-500 group-hover:border-white/30 group-hover:bg-white/[0.12] group-hover:shadow-[0_0_35px_rgba(255,255,255,0.12)] motion-safe:group-hover:rotate-3 motion-safe:group-hover:scale-110">
                  <Icon aria-hidden="true" size={29} strokeWidth={2} />
                </div>
                <h3 className="relative text-xl font-bold leading-tight tracking-tight group-hover:bg-gradient-to-r group-hover:from-orange-300 group-hover:via-white group-hover:to-green-300 group-hover:bg-clip-text group-hover:text-transparent sm:text-2xl lg:min-h-[2.5em]">
                  {service.title}
                </h3>
                <p className="relative mt-4 flex-grow text-base leading-7 text-gray-300">
                  {service.description}
                </p>
                <ul className="relative mt-6 flex flex-wrap content-start gap-2 lg:min-h-[72px]">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-xs text-gray-300 backdrop-blur-md transition group-hover:border-white/20 group-hover:text-white"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="relative mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-semibold text-white transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300 motion-safe:group-hover:gap-3"
                >
                  {service.action}
                  <ArrowUpRight aria-hidden="true" size={17} className="shrink-0 text-orange-300 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                </Link>
                <div aria-hidden="true" className="relative mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-12 rounded-full bg-gradient-to-r from-orange-400 via-white to-green-400 transition-all duration-700 group-hover:w-full motion-reduce:transition-none" />
                </div>
              </article>
            );
          })}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[30px] border border-white/[0.13] bg-white/[0.045] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl md:mt-16 md:px-10 md:py-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-orange-500/[0.04] via-transparent to-green-500/[0.04]" />
          <div className="relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold">Already have software in place?</h3>
              <p className="mt-2 leading-7 text-gray-300">
                We can improve the design, connect your existing tools or deploy your
                app to the cloud. Ongoing support can include monitoring, security
                updates and maintenance.
              </p>
              <Link href="/services" className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-orange-200 underline-offset-4 hover:underline focus-visible:outline-offset-4">
                View all services <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-orange-400 via-white to-green-400 px-6 py-3 font-semibold text-black shadow-[0_10px_40px_rgba(255,255,255,0.08)] transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:hover:scale-105"
            >
              Start Your Project
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
