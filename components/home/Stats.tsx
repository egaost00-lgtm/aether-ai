import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Keep disabled until each business metric has been verified.
const showBusinessStats: boolean = false;

// Snapshot of Portfolio.tsx, including the flagship and collapsed cards.
// Update these totals when projects, statuses or repository links change.
const portfolioStats = [
  {
    value: "10",
    title: "Projects showcased",
    description: "Explore projects in home services, rail travel, education, healthcare and more.",
  },
  {
    value: "7",
    title: "Live products",
    description: "Try GharBuddy, plan a trip with BharatRail AI or ask Aether AI Council a question.",
  },
  {
    value: "5",
    title: "GitHub links",
    description: "Explore the code behind StreamFlix AI and BharatPlay, or read the network security assessment.",
  },
];

const businessStats = [
  { value: "50+", title: "Projects completed", description: "Digital products delivered" },
  { value: "98%", title: "Client satisfaction", description: "Focused on quality and results" },
  { value: "24/7", title: "Support available", description: "Ongoing technical assistance" },
  { value: "5+", title: "Years of experience", description: "Building digital products" },
];

export default function Stats() {
  const stats = showBusinessStats ? businessStats : portfolioStats;

  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.06),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.05] px-6 py-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-200/[0.06] via-transparent to-emerald-100/[0.025]"
          />
          <div className="relative flex flex-col items-start justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">
                <span aria-hidden="true" className="h-px w-8 bg-amber-300/50" />
                Aether AI Solutions
              </p>
              <h2 id="stats-heading" className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {showBusinessStats ? "Our track record" : "Our portfolio"}{" "}
                <span className="inline-block bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
                  in numbers.
                </span>
              </h2>
            </div>
            <Link
              href="#portfolio"
              className="group inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full border border-amber-200/30 bg-amber-200/[0.05] px-5 py-3 text-sm font-semibold text-amber-100 transition-colors hover:border-amber-200/60 hover:bg-amber-200/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Explore projects
              <ArrowRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </div>
          <dl className={`relative mt-2 grid gap-x-8 sm:mt-4 ${showBusinessStats ? "sm:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
            {stats.map(({ value, title, description }) => (
              <div key={title} className="group flex flex-col pt-7">
                <dt className="mt-4 text-lg font-semibold tracking-tight sm:text-xl">{title}</dt>
                <dd className="order-first text-5xl font-bold leading-none tracking-tight text-amber-200 tabular-nums sm:text-6xl lg:text-7xl">
                  {value}
                </dd>
                <dd className="mt-2 max-w-sm text-sm leading-6 text-gray-300">{description}</dd>
                <dd aria-hidden="true" className="mt-auto pt-6">
                  <div className="h-px bg-white/10">
                    <div className="h-full w-12 bg-gradient-to-r from-amber-300 to-amber-100/50 motion-safe:transition-[width] motion-safe:duration-500 group-hover:w-full" />
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
