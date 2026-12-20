"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  CloudCog,
  Building2,
  Layers3,
  ShieldCheck, GraduationCap, HeartPulse, Newspaper, Film, Users, Mail,
} from "lucide-react";

/* =========================================================
   NAVIGATION DATA
========================================================= */

const solutions = [
  {
    name: "Software Development",
    description: "Custom applications and APIs",
    icon: Code2,
    href: "/solutions/software-development",
  },
  {
    name: "AI & Automation",
    description: "AI agents and smart workflows",
    icon: BrainCircuit,
    href: "/ai-agents-pricing",
  },
  {
    name: "Cloud & DevOps",
    description: "Cloud and infrastructure solutions",
    icon: CloudCog,
    href: "/solutions/cloud-devops",
  },
  {
    name: "Enterprise IT",
    description: "Business systems and integrations",
    icon: Building2,
    href: "/solutions/enterprise-it",
  },
  {
    name: "SaaS Engineering",
    description: "Scalable digital products",
    icon: Layers3,
    href: "/solutions/saas-engineering",
  },
  {
    name: "Managed IT",
    description: "Maintenance and support",
    icon: ShieldCheck,
    href: "/solutions/managed-it",
  },
];

const groups = {
  Services: {
    items: solutions,
    action: "Explore all services",
    href: "/services",
  },
  Industries: {
    items: [
      { name: "Education", description: "ExamAI · Mock tests and practice", icon: GraduationCap },
      { name: "Healthcare", description: "AURACARE · Patient appointments", icon: HeartPulse },
      { name: "Media", description: "The Pulse · Live news coverage", icon: Newspaper },
      { name: "Entertainment", description: "StreamFlix AI · Movie discovery", icon: Film },
    ],
    action: "View these projects in our portfolio",
    href: "/portfolio",
  },
  Products: {
    items: [
      { name: "Aether AI Council", description: "Work with five AI agents", icon: BrainCircuit, href: "https://ai.aetheraisolutions.in/" },
      { name: "ExamAI", description: "Practice for competitive exams", icon: GraduationCap, href: "https://exam-ai-amber.vercel.app/" },
    ],
    action: "View all projects",
    href: "/portfolio",
  },
  Company: {
    items: [
      { name: "About Aether", description: "Our work and founder", icon: Users, href: "/about" },
      { name: "Contact", description: "Talk to us about your project", icon: Mail, href: "/contact" },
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
  const [pricing, setPricing] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  function close() {
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    close();
    const sync = () => setPricing(location.hash === "#pricing");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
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
    setPricing(href === "/#pricing");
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
                const active = pathname === "/" ? (pricing ? name === "Pricing" : name === "Home") : pathname === href;
                return (
                  <Link key={name} href={href} onClick={() => navigate(href)}
                    aria-current={active ? (name === "Pricing" ? "location" : "page") : undefined}
                    className={control + (active ? " text-[#50e8df]" : " text-slate-300")}>
                    {name}
                  </Link>
                );
              }
              const group = groups[name];
              const expanded = open === name;
              const selected = (name === "Services" && pathname === "/services") ||
                group.items.some(item => "href" in item && item.href === pathname);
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
                    className="rounded-2xl border border-white/10 bg-[#0a121e] p-2 xl:absolute xl:inset-x-0 xl:top-full xl:mx-auto xl:mt-3 xl:max-h-[calc(100dvh-7rem)] xl:w-[660px] xl:overflow-y-auto xl:rounded-3xl xl:p-5 xl:shadow-2xl">
                    <div className="grid gap-1 sm:grid-cols-2">
                      {group.items.map(item => {
                        const Icon = item.icon;
                        const content = (
                          <>
                            <Icon aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[#50e8df]"/>
                            <span className="text-sm font-semibold">{item.name}
                              <span className="mt-1 block text-xs font-normal leading-5 text-slate-300">{item.description}</span>
                            </span>
                          </>
                        );
                        const row = "flex items-start gap-3 rounded-xl p-3";
                        if (!("href" in item)) return <div key={item.name} className={row}>{content}</div>;
                        const href = item.href;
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
            <Link href="/contact" onClick={close} className={focus + " rounded-full bg-[#50e8df] px-5 py-3 font-semibold text-[#041214] hover:bg-[#8dfcf3]"}>Let&apos;s Build →</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
