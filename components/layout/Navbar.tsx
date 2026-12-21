"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Code2, Smartphone, Workflow, LayoutDashboard, Home, Train,
  BrainCircuit,
  CloudCog,
  Building2,
  Layers3,
  ShieldCheck, GraduationCap, HeartPulse, Newspaper, Film, Users, Mail,
} from "lucide-react";

/* =========================================================
   NAVIGATION DATA
========================================================= */

const productMap = {
  council: { name: "Aether AI Council", description: "Compare answers from five AI agents", icon: BrainCircuit, href: "https://ai.aetheraisolutions.in" },
  gharBuddy: { name: "GharBuddy", description: "Find and book home services", icon: Home, href: "https://gharbuddy.aetheraisolutions.in/" },
  bharatRail: { name: "BharatRail AI", description: "Plan journeys and check train status", icon: Train, href: "https://bharatrail-ai.vercel.app/" },
  examAI: { name: "ExamAI", description: "Practise for competitive exams", icon: GraduationCap, href: "https://exam-ai-amber.vercel.app/" },
  pulse: { name: "The Pulse", description: "Follow headlines and live news", icon: Newspaper, href: "https://the-pulse-olive.vercel.app" },
  streamFlix: { name: "StreamFlix AI", description: "Discover films with AI recommendations", icon: Film, href: "https://streamflix.aetheraisolutions.in" },
  bharatPlay: { name: "BharatPlay", description: "Explore a streaming catalogue", icon: Film, href: "https://bharatplay.aetheraisolutions.in" },
} as const;

const groups = {
  Services: {
    items: [
      { name: "Websites & Web Apps", description: "Sites, booking systems and portals", icon: Code2, href: "/solutions/software-development" },
      { name: "Mobile App Development", description: "Discuss an iOS or Android app", icon: Smartphone, href: "/?plan=mobile-application#contact" },
      { name: "AI Applications & Agents", description: "Compare AI agent packages", icon: BrainCircuit, href: "/ai-agents-pricing" },
      { name: "Business Automation", description: "Connect tools and automate workflows", icon: Workflow, href: "/solutions/enterprise-it" },
      { name: "SaaS & Product Development", description: "MVPs and subscription platforms", icon: Layers3, href: "/solutions/saas-engineering" },
      { name: "Dashboards & Business Systems", description: "Discuss a reporting dashboard", icon: LayoutDashboard, href: "/?plan=business-dashboard#contact" },
      { name: "Cloud & DevOps", description: "Infrastructure and deployment", icon: CloudCog, href: "/solutions/cloud-devops" },
      { name: "Maintenance & Support", description: "Monitoring, updates and ongoing care", icon: ShieldCheck, href: "/solutions/managed-it" },
    ],
    action: "Explore all services",
    href: "/services",
  },
  Industries: {
    items: [
      { ...productMap.gharBuddy, name: "Home Services", description: "GharBuddy · Service bookings" },
      { ...productMap.bharatRail, name: "Travel & Rail", description: "BharatRail AI · Journey planning" },
      { ...productMap.examAI, name: "Education", description: "ExamAI · Mock tests and practice" },
      { name: "Healthcare", description: "AURACARE · View code on GitHub", icon: HeartPulse, href: "https://github.com/egaost00-lgtm/auracare" },
      { ...productMap.pulse, name: "Media", description: "The Pulse · Live news coverage" },
      { ...productMap.streamFlix, name: "Entertainment", description: "StreamFlix AI · Movie discovery" },
    ],
    action: "Explore industry projects",
    href: "/#portfolio",
  },
  Products: {
    items: Object.values(productMap),
    action: "View all projects",
    href: "/#portfolio",
  },
  Company: {
    items: [
      { name: "About Aether", description: "Meet Akash Rajpoot, our founder", icon: Users, href: "/about" },
      { name: "Portfolio in numbers", description: "Projects, live products and code", icon: Building2, href: "/#stats" },
      { name: "Contact", description: "Get in touch with Aether", icon: Mail, href: "/contact" },
      { name: "Project enquiry", description: "Choose a service and pricing market", icon: Code2, href: "/#contact" },
    ],
    action: "Explore our work",
    href: "/portfolio",
  },
};

type Group = keyof typeof groups;
const entries = ["Home", "Services", "Industries", "Products", "Portfolio", "Pricing", "Company"] as const;
const pages = { Home: "/", Portfolio: "/portfolio", Pricing: "/#pricing" };
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#50e8df]";
const control = focus + " flex w-full items-center justify-between gap-1 rounded-xl px-3 py-3 text-sm font-medium hover:bg-white/10 hover:text-white xl:w-auto xl:rounded-full xl:py-2 xl:text-[13px]";

export default function Navbar() {
  const pathname = usePathname();
  const id = useId();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<Group | null>(null);
  const [mobile, setMobile] = useState(false);
  const [hash, setHash] = useState("");
  const [scrolled, setScrolled] = useState(false);

  function close() {
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    close();
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [pathname]);

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 20);
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    const desktop = window.matchMedia("(min-width: 80rem)");
    scroll();
    desktop.addEventListener("change", close);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  function navigate(href: string) {
    setHash(href.includes("#") ? href.slice(href.indexOf("#")) : "");
    close();
  }

  return (
    <header
      ref={header}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (open) {
          document.getElementById(id + open)?.focus();
          setOpen(null);
        } else if (mobile) {
          close();
          toggle.current?.focus();
        }
      }}
      className={`fixed inset-x-0 top-4 z-50 mx-auto w-[94%] max-w-7xl rounded-3xl border border-[#50e8df]/20 text-white shadow-2xl backdrop-blur-2xl transition-colors xl:rounded-full ${scrolled || mobile || open ? "bg-[#060b12]/95" : "bg-[#060b12]/75"}`}
    >
      <div className="flex items-center justify-between gap-2 px-4 py-3 xl:px-6">
        <Link href="/" onClick={() => navigate("/")} className={focus + " flex shrink-0 items-center gap-3 rounded-full"}>
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border border-[#50e8df]/30 bg-[#50e8df]/10 font-bold text-[#50e8df]">A</span>
          <span className="text-sm font-semibold leading-tight">Aether AI
            <span className="mt-1 block text-[10px] font-medium tracking-[0.18em] text-slate-300">SOLUTIONS</span>
          </span>
        </Link>

        <button ref={toggle} type="button" aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile} aria-controls={id + "nav"}
          onClick={() => mobile ? close() : setMobile(true)}
          className={focus + " grid h-11 w-11 place-items-center rounded-full border border-white/15 xl:hidden"}>
          {mobile ? <X size={21}/> : <Menu size={21}/>}
        </button>

        <nav id={id + "nav"} aria-label="Main navigation"
          className={`${mobile ? "flex" : "hidden"} absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-[#080f19] p-3 shadow-2xl xl:static xl:mt-0 xl:flex xl:max-h-none xl:flex-1 xl:flex-row xl:items-center xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}>
          <div className="xl:mx-auto xl:flex xl:items-center">
            {entries.map((name) => {
              if (name === "Home" || name === "Pricing" || name === "Portfolio") {
                const href = pages[name];
                const active = pathname === "/"
                  ? (hash === "#pricing" ? name === "Pricing" : hash === "#portfolio" ? name === "Portfolio" : name === "Home")
                  : pathname === href;
                return (
                  <Link key={name} href={href} onClick={() => navigate(href)}
                    aria-current={active ? (pathname === "/" && name !== "Home" ? "location" : "page") : undefined}
                    className={control + (active ? " text-[#50e8df]" : " text-slate-300")}>
                    {name}
                  </Link>
                );
              }
              const group = groups[name];
              const expanded = open === name;
              const selected = (name === "Services" && pathname === "/services") ||
                group.items.some(item => item.href === pathname);
              return (
                <div key={name} onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    setOpen(previous => previous === name ? null : previous);
                  }
                }}>
                  <button type="button" id={id + name} aria-expanded={expanded}
                    aria-controls={id + name + "panel"} onClick={() => setOpen(expanded ? null : name)}
                    className={control + (expanded || selected ? " bg-white/5 text-[#50e8df]" : " text-slate-300")}>
                    {name}
                    <ChevronDown aria-hidden="true" size={15} className={`motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`}/>
                  </button>
                  <div id={id + name + "panel"} hidden={!expanded}
                    className="rounded-2xl border border-white/10 bg-[#0a121e] p-2 xl:absolute xl:inset-x-0 xl:top-full xl:mx-auto xl:mt-3 xl:max-h-[calc(100dvh-7rem)] xl:w-[740px] xl:overflow-y-auto xl:rounded-3xl xl:p-5 xl:shadow-2xl">
                    <div className="grid gap-1 sm:grid-cols-2">
                      {group.items.map(item => {
                        const Icon = item.icon;
                        const content = (
                          <>
                            <Icon aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[#50e8df]"/>
                            <span className="min-w-0 text-sm font-semibold">{item.name}
                              <span className="mt-1 block text-xs font-normal leading-5 text-slate-300">{item.description}</span>
                            </span>
                          </>
                        );
                        const row = "flex items-start gap-3 rounded-xl p-3";
                        const href = item.href;
                        if (href.startsWith("https://")) {
                          return (
                            <a key={item.name} href={href} target="_blank" rel="noopener noreferrer"
                              onClick={close} className={row + " hover:bg-white/10 " + focus}>
                              {content}
                              <ArrowUpRight aria-hidden="true" size={15} className="ml-auto mt-1 shrink-0 text-[#50e8df]" />
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          );
                        }
                        return (
                          <Link key={item.name} href={href} onClick={() => navigate(href)}
                            aria-current={pathname === href ? "page" : undefined}
                            className={row + " hover:bg-white/10 " + focus}>
                            {content}
                          </Link>
                        );
                      })}
                    </div>
                    <Link href={group.href} onClick={() => navigate(group.href)}
                      className={focus + " mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#50e8df]/10 p-3 text-center text-sm font-medium text-[#79f6eb] hover:bg-[#50e8df]/20"}>
                      {group.action}<ArrowUpRight size={16} aria-hidden="true"/>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex shrink-0 flex-col gap-2 text-center text-sm xl:mt-0 xl:flex-row xl:text-xs">
            <Link href="/signup" onClick={close} className={focus + " rounded-full border border-white/20 bg-white/5 px-4 py-3 font-medium hover:bg-white/10"}>Client Portal</Link>
            <Link href="/#contact" onClick={() => navigate("/#contact")} className={focus + " rounded-full bg-[#50e8df] px-5 py-3 font-semibold text-[#041214] hover:bg-[#8dfcf3]"}>Let&apos;s Build →</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
