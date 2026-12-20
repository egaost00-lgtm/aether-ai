"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

const emailAddress = "hello@aetheraisolutions.in";

// Keep the submitted values in sync with /api/contact.
const services = [
  ["Website Development", "Websites & web applications"],
  ["AI Application & AI Agent", "AI applications & agents"],
  ["SaaS Product Development", "SaaS product development"],
  ["Business Automation", "Business automation"],
  ["Data Analytics & Business Intelligence", "Data analytics & business intelligence"],
  ["UI / UX Design", "UI/UX design"],
  ["Other", "Other / I’m not sure yet"],
] as const;

const fieldStyle =
  "block min-h-12 w-full min-w-0 rounded-2xl border border-white/20 bg-black/30 px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-gray-400 hover:border-white/30 focus:border-amber-200 focus:ring-2 focus:ring-amber-200/25 disabled:opacity-70";
const labelStyle = "mb-2 block text-sm font-medium text-gray-200";
const linkStyle =
  "rounded-sm text-amber-200 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";

export default function Contact() {
  const id = useId();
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
      service: read("service"),
      message: read("message"),
    };

    // Native required validation accepts spaces in text fields.
    for (const key of ["name", "message"] as const) {
      if (!payload[key]) {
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
              We’ll review your enquiry and follow up by email to discuss the scope and next steps.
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
                <select id={id + "-service"} name="service" required defaultValue="" className={fieldStyle + " [color-scheme:dark]"}>
                  <option value="" disabled className="bg-[#141414]">Select a service</option>
                  {services.map(([value, label]) => (
                    <option key={value} value={value} className="bg-[#141414]">{label}</option>
                  ))}
                </select>
              </div>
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
