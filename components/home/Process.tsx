"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Discovery",
    icon: Search,
    description:
      "We walk through your current workflow with you, identify the problem and agree on what the first release should do.",
    outcome: "A prioritised project scope",
  },
  {
    title: "Design",
    icon: PenTool,
    description:
      "We map the steps your users will take. You review the key screens and give feedback before development begins.",
    outcome: "Screen designs for review",
  },
  {
    title: "Development",
    icon: Code2,
    description:
      "We build the core features, connect your existing tools and test the product against the tasks your team needs to complete.",
    outcome: "A working version to test",
  },
  {
    title: "Launch & Scale",
    icon: Rocket,
    description:
      "We run final checks, deploy the product and use feedback from real users to plan what to improve next.",
    outcome: "A live product and next steps",
  },
];

export default function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.055),transparent_70%)]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-4 flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.32em] text-amber-300">
            <span aria-hidden="true" className="h-px w-9 bg-amber-300/40" />
            Our process
            <span aria-hidden="true" className="h-px w-9 bg-amber-300/40" />
          </p>
          <h2
            id="process-heading"
            className="text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl"
          >
            From idea{" "}
            <span className="inline-block bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
              to reality.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
            See what we build together, when you give feedback and what you
            receive at each stage.
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ title, icon: Icon, description, outcome }, index) => (
            <motion.li
              key={title}
              initial={reduceMotion ? false : { y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.07 }}
              className="flex min-w-0"
            >
              <div className="group relative isolate flex w-full flex-col overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.055] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors duration-300 hover:border-amber-200/40 hover:bg-white/[0.075] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-amber-200/[0.08] via-transparent to-emerald-100/[0.035] opacity-40 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div aria-hidden="true" className="mb-6 flex items-center justify-between gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.07] text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-colors group-hover:border-amber-200/40 group-hover:bg-amber-300/10">
                    <Icon size={26} strokeWidth={1.75} />
                  </span>
                  <span className="h-px grow bg-gradient-to-r from-amber-200/30 to-white/10" />
                  <span className="text-2xl font-semibold tabular-nums tracking-tight text-amber-100/75">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
                <p className="mb-7 mt-3 grow text-[0.9375rem] leading-7 text-gray-300">
                  {description}
                </p>

                <div className="border-t border-white/[0.12] pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                    What you get
                  </p>
                  <p className="mt-2 text-base font-medium leading-6 text-white">{outcome}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-[30px] border border-amber-200/15 bg-gradient-to-r from-amber-200/[0.07] to-white/[0.035] p-7 md:flex-row md:items-center md:px-10">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">What do you want to build?</h3>
            <p className="mt-2 max-w-xl leading-7 text-gray-300">
              Start with the problem you want to solve. We can work out the technical details together.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Discuss your project
            <ArrowRight aria-hidden="true" size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
