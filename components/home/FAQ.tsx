"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Question = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

const topics: { label: string; questions: Question[] }[] = [
  {
    label: "Planning & pricing",
    questions: [
      {
        q: "How much does a custom AI product cost?",
        a: "Our packages show starting prices for each market. Your quote depends on the features, integrations, infrastructure and security you need. We identify separate costs for cloud hosting, third-party APIs and phone services where they apply.",
        link: { href: "#pricing", label: "Compare starting prices" },
      },
      {
        q: "How long does an AI product take to build?",
        a: "The timeline depends on what you want to launch first, how ready your data is and which systems we need to connect. After reviewing those details, we propose milestones for development, testing and launch.",
      },
      {
        q: "How do we start a project with Aether AI?",
        a: "Tell us who will use the product, what they need to do and how they do it today. We’ll discuss your options and propose a scope, milestones and pricing before development begins.",
        link: { href: "/contact", label: "Share your project brief" },
      },
      {
        q: "Who owns the source code and intellectual property?",
        a: "Your project agreement sets out who owns the work, which source files you receive and how infrastructure access is handled. We clarify those terms and any third-party licences before development begins.",
      },
      {
        q: "Do you provide support after deployment?",
        a: "Yes. Support can cover bug fixes, updates, monitoring, performance improvements, AI usage costs and new features. Your agreement specifies the services included, support hours and response times.",
      },
    ],
  },
  {
    label: "Products & software",
    questions: [
      {
        q: "What does Aether AI Solutions build?",
        a: "We build custom business applications, SaaS platforms, websites, analytics tools and AI systems. For example, we can connect a customer enquiry form to your CRM and automate how leads reach your sales team.",
        link: { href: "#portfolio", label: "Explore our live products" },
      },
      {
        q: "Do you build complete AI products or just websites?",
        a: "We can build the entire product, from the screens customers use to the databases, sign-in system, dashboards and AI features behind them. We can also handle integrations and cloud deployment.",
      },
      {
        q: "Can you develop a custom SaaS product from scratch?",
        a: "Yes. We can design the product, build user accounts and permissions, connect payment or subscription services and deploy the application. We can also add AI features that support specific user tasks.",
      },
      {
        q: "Do you build business intelligence and AI data analytics systems?",
        a: "Yes. We can bring supported data sources into a dashboard, track metrics and use AI to highlight trends. The analysis we can offer depends on the quality, availability and structure of your data.",
      },
    ],
  },
  {
    label: "AI & automation",
    questions: [
      {
        q: "Can you build custom AI agents and business automation?",
        a: "Yes. Agents can qualify leads, answer support questions or retrieve information from your business records. We define which tasks each agent handles and which tools and data it can access.",
        link: { href: "/ai-agents-pricing", label: "View AI agent pricing" },
      },
      {
        q: "Can you build AI voice agents and call automation systems?",
        a: "Yes. Voice agents can handle enquiries, book appointments and qualify leads. Inbound and outbound calling options depend on your phone service provider, AI models and the systems you want to connect.",
      },
      {
        q: "Can you integrate AI with our existing software and APIs?",
        a: "Yes, where your systems support it. We review the API documentation, permissions, data access and security requirements before confirming how to connect your CRM, databases or other applications.",
      },
      {
        q: "Do you use existing AI models or build custom AI systems?",
        a: "We can build a custom system around an existing model. For example, an assistant can look up relevant passages from approved documents before answering. We consider specialised model development when your data, performance needs, security requirements and budget justify it.",
      },
    ],
  },
];

export default function FAQ() {
  const id = useId();
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const topic = topics[selected] ?? topics[0]!;
  const panelId = id + "-questions";

  return (
    <section
      id="faq"
      aria-labelledby={id + "-heading"}
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-16 text-white sm:py-20 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(251,191,36,0.07),transparent_65%)]" />
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">
            <span aria-hidden="true" className="h-px w-9 bg-amber-300/50" />
            FAQ
          </p>
          <h2 id={id + "-heading"} className="text-4xl font-black tracking-tight sm:text-5xl xl:text-6xl">
            Questions?<br />
            <span className="bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
              We’ve got answers.
            </span>
          </h2>
          <div role="group" aria-label="Choose a question topic" className="mt-7 grid gap-2 lg:max-w-sm">
            {topics.map(({ label, questions }, index) => {
              const active = selected === index;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={active}
                  aria-controls={panelId}
                  onClick={() => {
                    if (!active) {
                      setSelected(index);
                      setOpen(0);
                    }
                  }}
                  className={`flex min-h-12 items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                    active
                      ? "border-amber-200/40 bg-amber-200/10 text-amber-200"
                      : "border-white/10 bg-white/[0.035] text-gray-200 hover:border-white/25 hover:bg-white/[0.07]"
                  }`}
                >
                  {label}
                  <span className="text-xs font-medium tabular-nums">
                    {questions.length}<span className="sr-only"> questions</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div id={panelId} className="min-w-0 space-y-3">
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {topic.label}, {topic.questions.length} questions
          </p>
          {topic.questions.map(({ q, a, link }, index) => {
            const active = index === open;
            const questionId = id + "-q-" + selected + "-" + index;
            const answerId = questionId + "-answer";
            return (
              <div
                key={q}
                className={`overflow-hidden rounded-3xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-xl transition-colors ${
                  active
                    ? "border-amber-200/35 bg-gradient-to-br from-amber-200/[0.09] to-white/[0.045]"
                    : "border-white/[0.14] bg-white/[0.05] hover:border-amber-200/30"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={active}
                    aria-controls={answerId}
                    onClick={() => setOpen(active ? null : index)}
                    className="flex w-full items-center justify-between gap-4 rounded-3xl p-5 text-left text-base font-semibold leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300 sm:px-7 sm:text-lg sm:leading-7"
                  >
                    {q}
                    <span aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${active ? "bg-amber-300 text-black" : "bg-white/[0.07] text-amber-200"}`}>
                      {active ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                </h3>
                <div id={answerId} role="region" aria-labelledby={questionId} hidden={!active}>
                  {active && (
                    <motion.div
                      initial={reducedMotion ? false : { y: 5 }}
                      animate={{ y: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.2 }}
                      className="px-5 pb-6 sm:px-7"
                    >
                      <p className="border-t border-white/10 pt-4 text-[0.9375rem] leading-7 text-gray-300 sm:text-base sm:leading-8">{a}</p>
                      {link && (
                        <Link href={link.href} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-amber-200 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300">
                          {link.label}<ArrowUpRight aria-hidden="true" size={16} />
                        </Link>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            );
          })}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-4">
            <p className="text-sm text-gray-300">Have a question about your project?</p>
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
              Talk to us <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
