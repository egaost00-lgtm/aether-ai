"use client";

import { Suspense, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { useSearchParams } from "next/navigation";
import { servicePricing, carePricing } from "../../lib/servicePricing";

const emailAddress = "hello@aetheraisolutions.in";

// Each option keeps the existing server category and adds detail in the message.
const web = "Website Development";
const ai = "AI Application & AI Agent";
const saas = "SaaS Product Development";
const analytics = "Data Analytics & Business Intelligence";
const services = [
  ["Websites & web applications", web],
  [servicePricing.landingPage.name, web],
  [servicePricing.businessWebsite.name, web],
  [servicePricing.ecommerceWebsite.name, web],
  [servicePricing.customWebApplication.name, web],
  [servicePricing.bookingPlatform.name, web],
  [servicePricing.mobileApplication.name, "Other"],
  ["AI applications & agents", ai],
  [servicePricing.aiAgentDevelopment.name, ai],
  [servicePricing.aiAutomation.name, "Business Automation"],
  ["Business automation", "Business Automation"],
  [servicePricing.businessDashboard.name, analytics],
  ["Data analytics & business intelligence", analytics],
  ["SaaS product development", saas],
  [servicePricing.launchpadMVP.name, saas],
  [servicePricing.scaleProduct.name, saas],
  [servicePricing.aiTransformation.name, ai],
  [servicePricing.enterpriseSolutions.name, "Other"],
  ["UI/UX design", "UI / UX Design"],
  ["Cloud & deployment", "Other"],
  ["Security review", "Other"],
  [carePricing.websiteCare.name, "Other"],
  [carePricing.essentialCare.name, "Other"],
  [carePricing.growthCare.name, "Other"],
  [carePricing.scaleReliability.name, "Other"],
  ["Other / I’m not sure yet", "Other"],
] as const;

const projects = [
  ["Aether AI Council", "AI applications & agents"],
  ["GharBuddy", servicePricing.bookingPlatform.name],
  ["BharatRail AI", "AI applications & agents"],
  ["ExamAI", "SaaS product development"],
  ["AURACARE", "Websites & web applications"],
  ["AI Marketing Studio", "Business automation"],
  ["The Pulse", "Websites & web applications"],
  ["StreamFlix AI", "AI applications & agents"],
  ["Network Security Assessment", "Security review"],
  ["BharatPlay", "Websites & web applications"],
] as const;

const markets = [["INR", "India (INR)"], ["GBP", "UK (GBP)"], ["USD", "Global (USD)"]] as const;
const plans = [...Object.values(servicePricing), ...Object.values(carePricing)];
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Selection = { service: string; project: string; market: string };
const empty: Selection = { service: "", project: "", market: "" };

function fromQuery(query: string): Selection {
  const params = new URLSearchParams(query);
  const plan = plans.find(item => slug(item.name) === params.get("plan"));
  const project = projects.find(([title]) => title === params.get("project"));
  const market = markets.find(([code]) => code === params.get("market"));
  return {
    service: plan?.name ?? project?.[1] ?? "",
    project: project?.[0] ?? "",
    market: market?.[0] ?? "",
  };
}

// Isolate the URL reader so the rest of the form can render on static pages.
function EnquirySource({ apply }: { apply: (value: Selection) => void }) {
  const query = useSearchParams()?.toString() ?? "";
  useEffect(() => { apply(fromQuery(query)); }, [query, apply]);
  return null;
}

function enquiryDetails(selection: Selection, message: string) {
  const choice = services.find(([label]) => label === selection.service);
  const market = markets.find(([code]) => code === selection.market);
  const project = projects.find(([title]) => title === selection.project);
  const notes = [
    choice && "Requested service: " + choice[0],
    market && "Pricing market: " + market[1],
    project && "Similar project: " + project[0],
  ].filter(Boolean).join("\n");
  return { service: choice?.[1] ?? "Other", message: notes + "\n\n" + message };
}

const fieldStyle =
  "block min-h-12 w-full min-w-0 rounded-2xl border border-white/20 bg-black/30 px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-gray-400 hover:border-white/30 focus:border-amber-200 focus:ring-2 focus:ring-amber-200/25 disabled:opacity-70";
const labelStyle = "mb-2 block text-sm font-medium text-gray-200";
const linkStyle =
  "rounded-sm text-amber-200 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";

export default function Contact() {
  const id = useId();
  const [selection, setSelection] = useState<Selection>(empty);
  const pending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const loading = status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const payload = {
      name: read("name"),
      email: read("email"),
      company: read("company"),
      ...enquiryDetails(selection, read("message")),
    };

    // Native required validation accepts spaces in text fields.
    for (const key of ["name", "message"] as const) {
      if (!read(key)) {
        const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
          '[name="' + key + '"]'
        );
        if (field) {
          field.setCustomValidity(key === "name" ? "Enter your name." : "Tell us a little about your project.");
          field.reportValidity();
        }
        return;
      }
    }

    pending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setSelection(empty);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby={id + "-title"}
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-16 text-white sm:py-20 lg:py-28"
    >
      <Suspense fallback={null}><EnquirySource apply={setSelection} /></Suspense>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(251,191,36,0.075),transparent_65%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-amber-300">
            <span aria-hidden="true" className="h-px w-9 bg-amber-300/50" />
            Start a project
          </p>
          <h2 id={id + "-title"} className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            What would you<br />
            <span className="bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
              like to build?
            </span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            Tell us who you’re building for and what you want to make easier.
            A few sentences are enough to start.
          </p>
          <div className="mt-7 max-w-md border-t border-white/15 pt-6">
            <h3 className="text-lg font-semibold">What happens next?</h3>
            <p className="mt-2 text-sm leading-6 text-gray-300 sm:text-base sm:leading-7">
              Akash Rajpoot, founder of Aether AI Solutions, will review your enquiry and follow up by email to discuss your project.
              We typically reply within 24 hours.
            </p>
            <a href={"mailto:" + emailAddress} className={linkStyle + " mt-4 inline-flex max-w-full items-center gap-3 py-2 text-sm font-semibold sm:text-base"}>
              <Mail aria-hidden="true" className="shrink-0" size={19} />
              <span className="min-w-0 break-words">{emailAddress}</span>
            </a>
          </div>
        </div>

        <div className="relative min-w-0 overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.055] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:p-8 xl:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/75 to-transparent" />
          <h3 id={id + "-form"} className="mb-6 text-2xl font-bold tracking-tight">Project enquiry</h3>
          <form
            aria-labelledby={id + "-form"}
            aria-busy={loading}
            onSubmit={handleSubmit}
            onChange={() => {
              if (status === "success" || status === "error") setStatus("idle");
            }}
          >
            <fieldset disabled={loading} className="m-0 min-w-0 space-y-5 border-0 p-0">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor={id + "-name"} className={labelStyle}>Your name</label>
                  <input
                    id={id + "-name"} name="name" type="text" autoComplete="name"
                    placeholder="Full name" required className={fieldStyle}
                    onInput={event => event.currentTarget.setCustomValidity("")}
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor={id + "-email"} className={labelStyle}>Email address</label>
                  <input
                    id={id + "-email"} name="email" type="email" autoComplete="email"
                    placeholder="you@company.com" required className={fieldStyle}
                  />
                </div>
              </div>
              <div>
                <label htmlFor={id + "-company"} className={labelStyle}>
                  Company <span className="ml-1 text-xs font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id={id + "-company"} name="company" type="text" autoComplete="organization"
                  placeholder="Company name" className={fieldStyle}
                />
              </div>
              <div>
                <label htmlFor={id + "-service"} className={labelStyle}>What do you need?</label>
                <select id={id + "-service"} name="service" required value={selection.service}
                  onChange={event => setSelection({ ...selection, service: event.target.value })}
                  className={fieldStyle + " [color-scheme:dark]"}>
                  <option value="" disabled>Select a service or package</option>
                  {services.map(([label]) => (
                    <option key={label} value={label} className="bg-[#141414]">{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={id + "-market"} className={labelStyle}>Pricing market (optional)</label>
                <select id={id + "-market"} name="market" value={selection.market}
                  onChange={event => setSelection({ ...selection, market: event.target.value })}
                  className={fieldStyle + " [color-scheme:dark]"}>
                  <option value="">No preference</option>
                  {markets.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
                </select>
              </div>
              {selection.project && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200/20 bg-amber-200/5 px-4 py-2 text-sm text-amber-100">
                  <span>Similar project: {selection.project}</span>
                  <button type="button" className={linkStyle + " min-h-11 underline"}
                    onClick={() => setSelection({ ...selection, project: "" })}>Remove reference</button>
                </div>
              )}
              <div>
                <label htmlFor={id + "-message"} className={labelStyle}>Tell us about your project</label>
                <textarea
                  id={id + "-message"} name="message" rows={4} required
                  placeholder="For example, we want to qualify WhatsApp enquiries and send leads to our CRM."
                  className={fieldStyle + " resize-y leading-7"}
                  onInput={event => event.currentTarget.setCustomValidity("")}
                />
              </div>
              <button
                type="submit" disabled={loading}
                className="group flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-amber-300 px-5 py-4 font-bold text-black transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 disabled:cursor-wait disabled:opacity-70"
              >
                {loading ? "Sending…" : "Send project enquiry"}
                {loading ? (
                  <span aria-hidden="true" className="h-5 w-5 rounded-full border-2 border-black/25 border-t-black motion-safe:animate-spin" />
                ) : (
                  <ArrowRight aria-hidden="true" size={19} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                )}
              </button>
            </fieldset>
          </form>
          <div role="status" aria-atomic="true">
            {status === "success" && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-300/25 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-100">
                <CheckCircle2 aria-hidden="true" size={20} className="mt-0.5 shrink-0" />
                <p>Thanks for getting in touch. Your enquiry was sent. We typically reply by email within 24 hours.</p>
              </div>
            )}
          </div>
          {status === "error" && (
            <p role="alert" className="mt-5 rounded-2xl border border-red-300/25 bg-red-400/10 p-4 text-sm leading-6 text-red-100">
              We couldn’t confirm delivery. Your details are still here. Please try again or email{" "}
              <a href={"mailto:" + emailAddress} className={linkStyle + " break-words underline"}>{emailAddress}</a>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
