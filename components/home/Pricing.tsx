"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Bot, Brain, Building2, Check, Code2, Globe, Rocket,
  ShieldCheck, Workflow, Zap, CalendarDays, FileText, LayoutDashboard, ShoppingCart, Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  servicePricing, carePricing, type ServiceMarket,
} from "../../lib/servicePricing";

type Plan = {
  name: string;
  indiaPrice: string;
  ukPrice: string;
  internationalPrice: string;
  icon: LucideIcon;
  description: string;
  features: string[];
};

const markets = {
  india: { name: "India", currency: "INR", field: "indiaPrice" },
  uk: { name: "UK", currency: "GBP", field: "ukPrice" },
  international: { name: "Global", currency: "USD", field: "internationalPrice" },
} as const;

const marketIds = ["india", "uk", "international"] as const;
const storageKey = "aether-pricing-market";

const groups: { label: string; intro: string; monthly: boolean; plans: Plan[] }[] = [
  {
    label: "Websites & E-commerce",
    intro: "Compare a campaign page, a business website and an online shop.",
    monthly: false,
    plans: [
      {
        ...servicePricing.landingPage,
        icon: FileText,
        description: "Promote a single offer and give visitors one clear next step.",
        features: [
          "One responsive campaign page",
          "Enquiry form or call-to-action link",
          "Mobile and desktop checks",
          "Basic page metadata",
          "Deployment assistance",
        ],
      },
      {
        ...servicePricing.businessWebsite,
        icon: Globe,
        description: "Give customers a place to explore your services and send an enquiry.",
        features: [
          "Up to 5 standard pages",
          "Contact form integration",
          "14 days of agreed bug-fix support",
          "Business discovery & planning",
          "Premium responsive UI/UX",
          "Basic technical SEO setup",
          "Performance optimization",
          "Deployment assistance",
        ],
      },
      {
        ...servicePricing.ecommerceWebsite,
        icon: ShoppingCart,
        description: "Let customers browse your products and place orders online.",
        features: [
          "Product catalogue and product pages",
          "Shopping cart and checkout",
          "Payment gateway integration",
          "Order confirmation flow",
          "Checkout testing",
          "Catalogue size and shipping rules agreed in advance",
        ],
      },
    ],
  },
  {
    label: "Apps & Platforms",
    intro: "Choose a web application, a booking system or a mobile app.",
    monthly: false,
    plans: [
      {
        ...servicePricing.customWebApplication,
        icon: Code2,
        description: "Give customers or staff a browser-based workspace for a specific task.",
        features: [
          "One core business workflow",
          "Sign-in and access controls",
          "Database-backed forms and records",
          "Responsive interface",
          "Testing and deployment",
          "Integrations scoped separately",
        ],
      },
      {
        ...servicePricing.bookingPlatform,
        icon: CalendarDays,
        description: "Let customers choose a service, find an available time and request a booking.",
        features: [
          "Service catalogue and availability",
          "Booking and confirmation flow",
          "Booking management view",
          "Scheduling rules agreed in advance",
          "Mobile-friendly pages",
          "Testing and deployment",
        ],
      },
      {
        ...servicePricing.mobileApplication,
        icon: Smartphone,
        description: "Bring a core customer or team workflow to a mobile app.",
        features: [
          "Target platform agreed before quoting",
          "Mobile screens and navigation",
          "One core user workflow",
          "Agreed API connections",
          "Testing on agreed devices",
          "Release preparation",
        ],
      },
    ],
  },
  {
    label: "AI & Automation",
    intro: "Compare a custom assistant, an automated workflow and a reporting dashboard.",
    monthly: false,
    plans: [
      {
        ...servicePricing.aiAgentDevelopment,
        icon: Bot,
        description: "Build an agent that answers questions using your business knowledge and tools.",
        features: [
          "One defined AI agent",
          "Business knowledge integration",
          "Selected tool & API connections",
          "AI agent discovery & design",
          "LLM integration",
          "Conversation flow configuration",
          "Testing & deployment",
          "Initial optimization & handover",
        ],
      },
      {
        ...servicePricing.aiAutomation,
        icon: Workflow,
        description: "Connect your apps so a repeatable task can run from start to finish.",
        features: [
          "One defined automation workflow",
          "Selected API integrations",
          "n8n or custom workflow setup",
          "Workflow discovery & mapping",
          "AI integration where applicable",
          "Basic error handling",
          "Testing & deployment",
          "Workflow documentation",
        ],
      },
      {
        ...servicePricing.businessDashboard,
        icon: LayoutDashboard,
        description: "Track sales, orders or operations without switching between spreadsheets.",
        features: [
          "One dashboard with agreed metrics",
          "Connection to an agreed data source",
          "Charts and filters",
          "Access controls",
          "Data validation",
          "Dashboard handover",
        ],
      },
    ],
  },
  {
    label: "SaaS & Products",
    intro: "Compare an initial product release, a SaaS platform and a larger AI implementation.",
    monthly: false,
    plans: [
      {
        ...servicePricing.launchpadMVP,
        icon: Rocket,
        description: "Launch the first version of a product with one focused AI capability.",
        features: [
          "Full-stack application development",
          "One defined AI capability",
          "30 days of agreed post-launch support",
          "Product discovery & scoping",
          "Premium product UI/UX",
          "Database & authentication",
          "Selected API integrations",
          "Deployment & launch setup",
        ],
      },
      {
        ...servicePricing.scaleProduct,
        icon: Code2,
        description: "Build a SaaS platform with access controls, reporting and connected workflows.",
        features: [
          "Custom SaaS or business application",
          "AI agent or workflow integration",
          "60 days of agreed post-launch support",
          "Advanced backend architecture",
          "Database & access controls",
          "Business automation",
          "Operational dashboards",
          "Selected third-party integrations",
          "Testing & deployment",
        ],
      },
      {
        ...servicePricing.aiTransformation,
        icon: Brain,
        description: "Connect proprietary data and business applications through custom AI systems.",
        features: [
          "Custom AI applications",
          "Multi-agent systems where required",
          "Data pipelines & integrations",
          "AI architecture & technical discovery",
          "Advanced workflow automation",
          "Analytics & business intelligence",
          "Security & access-control design",
          "Performance testing",
          "Production deployment planning",
        ],
      },
    ],
  },
  {
    label: "Monthly Support",
    intro: "Compare basic website upkeep, application maintenance, ongoing improvements and incident support.",
    monthly: true,
    plans: [
      {
        ...carePricing.websiteCare,
        icon: ShieldCheck,
        description: "Maintain an existing business website with a limited monthly plan.",
        features: [
          "Minor fixes within agreed limits",
          "Routine security updates",
          "Monthly website health check",
          "Agreed maintenance hours and support window",
          "New pages and major changes quoted separately",
        ],
      },
      {
        ...carePricing.essentialCare,
        icon: ShieldCheck,
        description: "Keep an existing site or application maintained with a defined monthly scope.",
        features: [
          "Defined monthly maintenance scope",
          "Bug fixes within agreed limits",
          "Dependency & security updates",
          "Email support",
          "Monthly maintenance summary",
        ],
      },
      {
        ...carePricing.growthCare,
        icon: Zap,
        description: "Improve your product each month and manage how your AI tools use APIs.",
        features: [
          "Everything in Essential Care",
          "Defined monthly enhancement hours",
          "AI/API usage optimization",
          "Workflow & prompt improvements",
          "Priority support",
          "Monthly optimization review",
        ],
      },
      {
        ...carePricing.scaleReliability,
        icon: Workflow,
        description: "Plan maintenance and incident response for systems your business depends on.",
        features: [
          "Expanded maintenance coverage",
          "Monitoring where configured",
          "Agreed incident response targets",
          "Infrastructure optimization",
          "Performance & reliability reviews",
          "Custom support arrangements",
        ],
      },
    ],
  },
];

const enterprise: Plan = {
  ...servicePricing.enterpriseSolutions,
  icon: Building2,
  description: "Combine software, AI and cloud infrastructure around your organisation’s requirements.",
  features: [
    "Enterprise technical discovery",
    "Custom software architecture",
    "Enterprise AI applications",
    "Voice & call agents where required",
    "Cloud & infrastructure planning",
    "Enterprise integrations",
    "Security requirements assessment",
    "Testing & operational handover",
    "Custom support & SLA agreement",
  ],
};

function contactLink(name: string, currency: string) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/?plan=${encodeURIComponent(slug)}&market=${currency}#contact`;
}

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const glass = "rounded-[30px] border shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl";
const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold transition-colors " + focus;
const gold = action + " bg-amber-300 text-black hover:bg-amber-200";
const outline = action + " border border-white/20 bg-white/5 hover:border-amber-200/60 hover:text-amber-200";

function Features({ items, wide = false }: { items: string[]; wide?: boolean }) {
  return (
    <ul className={`grid gap-3 ${wide ? "md:grid-cols-2 xl:grid-cols-3" : ""}`}>
      {items.map(item => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-gray-200">
          <Check size={16} className="mt-1 shrink-0 text-amber-200" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Pricing() {
  const [market, setMarket] = useState<ServiceMarket>("india");
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved === "india" || saved === "uk" || saved === "international") {
        setMarket(saved);
      }
    } catch {
      // Keep the default if this browser blocks session storage.
    }
  }, []);

  function chooseMarket(id: ServiceMarket) {
    setMarket(id);
    try {
      sessionStorage.setItem(storageKey, id);
    } catch {
      // The selection still works for the current page.
    }
  }

  const { currency, field } = markets[market];
  const group = groups[selected]!;
  const enterprisePrice = enterprise[field];

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-20 text-white lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(251,191,36,0.055),transparent_65%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <header className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-amber-300">Pricing</p>
          <h2 id="pricing-heading" className="text-balance text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            What will your <span className="bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">project cost?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-300">
            Choose your market and a category. Compare starting prices and included features. Your written proposal confirms the scope and final price.
          </p>
        </header>

        <div className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-1 rounded-3xl border border-white/15 bg-white/5 p-1.5 sm:rounded-full" role="group" aria-label="Pricing market">
          {marketIds.map(id => (
            <button key={id} type="button" aria-pressed={market === id} onClick={() => chooseMarket(id)}
              className={`${focus} flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-sm font-semibold transition-colors sm:flex-row sm:gap-2 sm:rounded-full ${market === id ? "bg-amber-300 text-black" : "text-gray-200 hover:bg-white/10"}`}>
              {markets[id].name} <span className="text-xs font-normal">{markets[id].currency}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-xs leading-5 text-gray-400">Rates are set separately for each market.</p>

        <div role="group" aria-label="Type of work" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((option, index) => {
            const example = option.plans[0]!;
            const amount = example[field];
            const active = selected === index;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                aria-controls="pricing-plans"
                onClick={() => {
                  if (!active) {
                    setSelected(index);
                    setExpanded(false);
                  }
                }}
                className={`${focus} flex min-w-0 flex-col gap-1 rounded-2xl border px-4 py-4 text-left transition-colors sm:px-5 ${active
                  ? "border-amber-200/60 bg-amber-200/10 text-amber-200"
                  : "border-white/15 bg-white/[0.035] text-white hover:border-white/40"}`}
              >
                <span className="flex w-full items-center justify-between gap-2 font-semibold">
                  {option.label}
                  {active && <Check size={18} aria-hidden="true" className="shrink-0" />}
                </span>
                <span className="text-sm leading-6 text-gray-300">
                  {example.name} · <span className="font-medium text-amber-100 tabular-nums">{amount}</span>
                  {option.monthly && " per month"}
                </span>
              </button>
            );
          })}
          <a href="#enterprise-pricing" className={`${focus} flex flex-col justify-center gap-1 rounded-2xl border border-white/15 bg-white/[0.035] px-4 py-4 hover:border-white/40 sm:px-5`}>
            <span className="flex items-center justify-between gap-2 font-semibold">{enterprise.name}<ArrowRight size={17} aria-hidden="true" /></span>
            <span className="text-sm leading-6 text-amber-100">{enterprisePrice}</span>
          </a>
        </div>
        <p className="mt-4 text-center text-sm leading-6 text-gray-300">
          Mobile apps and bookings are under Apps &amp; Platforms. Find business dashboards under AI &amp; Automation.
        </p>

        <div className="my-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p aria-live="polite" aria-atomic="true" className="max-w-3xl text-sm leading-6 text-gray-300">
            <span className="mb-1 block font-semibold text-white">{group.label} · {currency}</span>{group.intro}
          </p>
          <button type="button" aria-expanded={expanded} aria-controls="pricing-plans" onClick={() => setExpanded(value => !value)}
            className={`${focus} min-h-11 rounded-lg text-sm font-semibold text-amber-200 underline underline-offset-4 hover:text-white`}>
            {expanded ? "Show highlights only" : "Show all features"}
          </button>
        </div>

        <div id="pricing-plans" className={`grid gap-5 ${group.monthly ? "md:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {group.plans.map(plan => {
            const Icon = plan.icon;
            const price = plan[field];
            const custom = price === "Custom Quote";
            const label = custom ? "Request a quote" : group.monthly ? "Discuss support" : "Discuss your project";
            return (
              <article key={plan.name} className={`${glass} flex min-w-0 flex-col p-6 transition-colors sm:p-7 border-white/[0.14] bg-white/[0.055] hover:border-amber-200/30`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-amber-200/20 bg-amber-200/10 text-amber-200">
                    <Icon aria-hidden="true" size={23} />
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-amber-100">{currency}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{plan.name}</h3>
                <p className="mt-4 text-3xl font-bold tracking-tight text-amber-200 tabular-nums [overflow-wrap:anywhere] xl:text-4xl">{price}</p>
                <p className="mt-1 text-sm text-gray-300">{custom ? "Quoted after discovery" : group.monthly ? "Per month" : "One-time project · Starting price"}</p>
                <p className="mt-5 text-sm leading-6 text-gray-300 lg:min-h-[72px]">{plan.description}</p>
                <div className="mb-7 mt-5 grow border-t border-white/10 pt-5">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-amber-100">{expanded ? "Example scope" : "Highlights"}</p>
                  <Features items={expanded ? plan.features : plan.features.slice(0, 3)} />
                </div>
                <Link href={contactLink(plan.name, currency)} className={outline}>
                  {label}<span className="sr-only"> for {plan.name}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-sm leading-6 text-gray-400">
          {group.monthly
            ? "Monthly support depends on an agreed contract, coverage schedule, included hours, response targets and exclusions. Major features, infrastructure and AI usage are quoted separately."
            : "Project prices cover the agreed build. Hosting, third-party subscriptions and AI usage may cost extra."}
        </p>

        <article id="enterprise-pricing" className={`${glass} scroll-mt-28 mt-9 border-white/15 bg-white/[0.045] p-6 sm:p-8`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight">
                <Building2 className="shrink-0 text-amber-200" aria-hidden="true" />{enterprise.name}
              </h3>
              <p className="mt-3 leading-7 text-gray-300">{enterprise.description}</p>
            </div>
            <div className="shrink-0 md:text-right">
              <p className="mb-3 text-2xl font-semibold text-amber-200">{enterprisePrice === "Custom Quote" ? enterprisePrice : "From " + enterprisePrice}</p>
              <Link className={outline} href={contactLink(enterprise.name, currency)}>Request a custom quote <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <details className="mt-5 border-t border-white/10 pt-3">
            <summary className={`${focus} w-fit cursor-pointer rounded-lg py-3 text-sm font-semibold text-amber-200`}>Explore enterprise scope</summary>
            <div className="pt-3"><Features items={enterprise.features} wide /></div>
          </details>
        </article>

        <div className={`${glass} mt-5 flex flex-col items-start justify-between gap-6 border-amber-200/20 bg-amber-200/[0.045] p-6 sm:p-8 md:flex-row md:items-center`}>
          <div className="max-w-xl">
            <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight"><Bot className="shrink-0 text-amber-200" aria-hidden="true" />WhatsApp & Instagram AI agents</h3>
            <p className="mt-3 leading-7 text-gray-300">These channel-specific packages have a setup fee and a monthly service fee. Compare them separately from one-time custom AI agent development.</p>
          </div>
          <Link href="/ai-agents-pricing" className={gold + " shrink-0"}>View AI agent pricing <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>

        <div className="mx-auto mt-9 max-w-3xl text-center">
          <p className="text-gray-200">Need a different scope?{" "}
            <Link href={`/?market=${currency}#contact`} className={`${focus} rounded font-semibold text-amber-200 underline underline-offset-4`}>Discuss a custom project</Link>
          </p>
          <p className="mt-5 text-xs leading-6 text-gray-400">
            Starting prices are estimates. Your written proposal confirms fees, deliverables, timelines, applicable taxes, hosting, subscriptions and AI usage charges.
          </p>
        </div>
      </div>
    </section>
  );
}
