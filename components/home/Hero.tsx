"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const capabilities = [
  "Web Applications", "Mobile Apps", "AI Agents", "SaaS Platforms", "Business Automation",
];

const features = [
  ["⌘", "Web & Mobile Apps", "Business websites, booking platforms and customer portals."],
  ["✦", "AI Agents", "Assistants that answer questions and qualify enquiries."],
  ["◈", "SaaS Products", "From a first working version to a subscription platform."],
  ["↗", "Business Automation", "Connect your CRM, follow-ups and reporting in one workflow."],
];

const nodes = [
  [70,105], [145,80], [210,120], [300,75], [105,190], [180,155],
  [230,210], [300,185], [345,245], [65,275], [150,315], [230,270],
];

function NeuralSphere({ still }: { still: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={still ? false : { opacity: 0, scale: 0.85, x: 30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 1.1 }}
      className="relative mx-auto w-full max-w-[550px]"
    >
      <div className="absolute inset-[14%] rounded-full bg-violet-600/25 blur-[75px]" />
      <motion.div
        className="relative aspect-square w-full"
        animate={still ? { y: 0 } : { y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: still ? 0 : Infinity, ease: "easeInOut" }}
      >
        {["inset-[5%]", "inset-[13%]"].map((inset, i) => (
          <motion.div
            key={inset}
            className={`absolute ${inset} rounded-full border border-violet-300/25`}
            animate={{ rotate: still ? 0 : i ? -360 : 360 }}
            transition={{ duration: i ? 22 : 30, repeat: still ? 0 : Infinity, ease: "linear" }}
          >
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-violet-200 shadow-[0_0_12px_3px_#8b5cf6]" />
          </motion.div>
        ))}

        <div className="absolute inset-[17%] overflow-hidden rounded-full border border-violet-200/40 bg-gradient-to-br from-violet-300/20 via-[#17102d]/80 to-black shadow-[inset_0_0_50px_rgba(167,139,250,0.25),0_0_80px_rgba(124,58,237,0.3)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_35%,transparent_70%,rgba(139,92,246,0.2))]" />
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
            <defs>
              <radialGradient id="aetherHeroGlow">
                <stop stopColor="#fff" />
                <stop offset=".35" stopColor="#C4B5FD" />
                <stop offset="1" stopColor="#8B5CF6" />
              </radialGradient>
            </defs>
            <path
              stroke="#A78BFA" strokeWidth="1.3" opacity=".65"
              d="M70 105L145 80L210 120L300 75V185L345 245L230 270L150 315L65 275L105 190Z
                 M105 190L180 155L210 120L230 210L300 185L230 270L180 155L70 105
                 M145 80L180 155L230 210V270 M105 190L150 315 M180 155L300 185"
            />
            <g fill="url(#aetherHeroGlow)">
              {nodes.map(([cx, cy], i) => (
                <motion.circle
                  key={i} cx={cx} cy={cy} r={4}
                  animate={still ? { opacity: 1, r: 4 } : { opacity: [0.4, 1, 0.4], r: [3, 6, 3] }}
                  transition={{ duration: 2 + i % 3, repeat: still ? 0 : Infinity, delay: i * 0.15 }}
                />
              ))}
            </g>
            {!still && (
              <motion.circle
                cx={200} cy={200} r={45} stroke="#C4B5FD"
                animate={{ r: [45, 110], opacity: [0.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <span className="bg-gradient-to-br from-white via-violet-200 to-violet-500 bg-clip-text text-[clamp(3.5rem,11vw,5.625rem)] font-bold text-transparent drop-shadow-[0_0_25px_rgba(167,139,250,0.9)]">
              Λ
            </span>
          </div>
          <div className="absolute left-[15%] top-[10%] h-[35%] w-[55%] rounded-full bg-white/10 blur-2xl" />
        </div>

        <div className="absolute inset-[10%]" style={{ transform: "rotate(-18deg) rotateX(65deg)" }}>
          <motion.div
            className="absolute inset-0 rounded-full border border-transparent border-b-violet-500/50 border-t-violet-200/80"
            animate={{ rotate: still ? 0 : 360 }}
            transition={{ duration: 12, repeat: still ? 0 : Infinity, ease: "linear" }}
          />
        </div>
        {[
          ["right-0 top-[21%]", "AI-powered", "Code & testing"],
          ["bottom-[17%] left-0", "Human-led", "Design & review"],
        ].map(([position, label, detail]) => (
          <div key={label} className={`absolute ${position} rounded-xl border border-violet-300/25 bg-[#100B20]/90 px-3 py-2 shadow-[0_0_30px_rgba(124,58,237,0.2)] backdrop-blur-xl sm:px-4 sm:py-3`}>
            <p className="text-[9px] font-semibold uppercase tracking-widest text-violet-300 sm:text-[10px]">{label}</p>
            <p className="mt-1 text-[11px] text-white/80 sm:text-sm">{detail}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const still = Boolean(useReducedMotion());
  const reveal = (delay: number) => ({
    initial: { opacity: still ? 1 : 0, y: still ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: still ? 0 : 0.65, delay: still ? 0 : delay },
  });

  return (
    <section aria-labelledby="aether-title" className="relative isolate min-h-screen overflow-hidden bg-[#07060D] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 top-10 h-[650px] w-[650px] rounded-full bg-violet-700/[0.12] blur-[150px]" />
        <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-purple-900/[0.12] blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(124,58,237,0.10),transparent_55%)]" />
        <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:65px_65px]" />
        {!still && Array.from({ length: 12 }, (_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-violet-300 shadow-[0_0_12px_3px_rgba(139,92,246,0.35)]"
            style={{ left: `${8 + (i * 17) % 90}%`, top: `${12 + (i * 23) % 75}%` }}
            animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.7, 1.3, 0.7], y: [0, -12, 0] }}
            transition={{ duration: 3 + i % 4, repeat: Infinity, delay: i * 0.25 }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-36 lg:px-12 lg:pt-40">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[1.12fr_1fr] lg:gap-6">
          <div className="relative z-10 mx-auto w-full min-w-0 max-w-[680px] lg:mx-0">
            <motion.div {...reveal(0)} className="mb-6 inline-flex items-center gap-3 rounded-full border border-violet-400/25 bg-violet-500/[0.07] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-violet-200 sm:text-xs">
              Human-led <span aria-hidden="true" className="text-violet-400">✦</span> AI-powered
            </motion.div>
            <motion.h1
              id="aether-title" {...reveal(0.08)}
              className="text-[clamp(2rem,9vw,4.4rem)] font-semibold leading-[1.08] tracking-[-0.05em] lg:text-[clamp(2.8rem,4.25vw,3.75rem)]"
            >
              We Build Software.{" "}
              <span className="block bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text pb-1 text-transparent">
                We Engineer Intelligence.
              </span>
            </motion.h1>
            <motion.p {...reveal(0.16)} className="mt-5 max-w-[560px] text-base leading-7 text-white/80 sm:mt-6 sm:text-lg sm:leading-8">
              Aether AI Solutions builds custom software, SaaS platforms and AI agents
              that automate everyday work. You work directly with our founder, Akash Rajpoot,
              from the first conversation through launch.
            </motion.p>
            <motion.ul {...reveal(0.24)} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/75 sm:text-sm">
              {capabilities.map((name) => (
                <li key={name} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-violet-400" />{name}
                </li>
              ))}
            </motion.ul>
            <motion.div initial={{ width: still ? 190 : 0 }} animate={{ width: 190 }} transition={{ duration: still ? 0 : 1 }} className="mt-6 h-px bg-gradient-to-r from-violet-400 via-purple-500 to-transparent" />
            <motion.div {...reveal(0.32)} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link href="/contact" className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 text-sm font-semibold shadow-[0_0_35px_rgba(124,58,237,0.3)] transition-all hover:shadow-[0_0_50px_rgba(124,58,237,0.5)] focus-visible:outline-offset-4 motion-safe:hover:-translate-y-1">
                Start Your Project <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1">→</span>
              </Link>
              <Link href="/portfolio" className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.035] px-6 py-4 text-sm font-medium transition-colors hover:border-violet-400/60 hover:bg-violet-500/10 focus-visible:outline-offset-4">
                Explore Our Work <span aria-hidden="true">↗</span>
              </Link>
            </motion.div>
          </div>
          <NeuralSphere still={still} />
        </div>

        <motion.p {...reveal(0.45)} className="mt-8 border-t border-white/10 pt-6 text-center text-[10px] font-medium uppercase leading-6 tracking-[0.16em] text-white/65 sm:mt-14 sm:text-xs">
          Founder-led engineering · Built in India · Global delivery
        </motion.p>
        <div className="mt-6 grid grid-cols-1 gap-3 min-[370px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {features.map(([icon, title, description], i) => (
            <motion.div key={title} {...reveal(0.5 + i * 0.08)} className="group rounded-2xl border border-violet-400/15 bg-white/[0.025] p-4 transition-colors hover:border-violet-400/40 hover:bg-violet-500/[0.06] sm:p-5">
              <span aria-hidden="true" className="text-2xl text-violet-400 group-hover:text-violet-300 sm:text-3xl">{icon}</span>
              <h2 className="mt-3 text-sm font-semibold sm:text-base">{title}</h2>
              <p className="mt-2 text-xs leading-5 text-white/70 sm:text-sm">{description}</p>
            </motion.div>
          ))}
        </div>
        <p aria-hidden="true" className="mt-8 text-center text-[10px] uppercase tracking-[0.25em] text-white/60">Scroll to Explore ↓</p>
      </div>
    </section>
  );
}
