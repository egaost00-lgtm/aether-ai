import Link from "next/link";
import { ArrowRight, ArrowUpRight, Brain, Home, Train } from "lucide-react";

type Testimonial = {
  name: string;
  company: string;
  initials: string;
  review: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  approved: boolean;
};

// Set approved to true individually once the client has approved the quote
// and attribution for publication. Only include a rating the client supplied.
const testimonials: Testimonial[] = [
  {
    name: "Rahul Sharma",
    company: "Startup Founder",
    initials: "RS",
    approved: false,
    review:
      "Aether AI Solutions delivered a premium website that exceeded our expectations. Fast, modern, and highly professional. The communication throughout the project was excellent.",
  },
  {
    name: "Priya Mehta",
    company: "Healthcare Clinic",
    initials: "PM",
    approved: false,
    review:
      "Excellent communication and outstanding UI design. The website now feels premium, performs much better, and provides a significantly improved experience for our patients.",
  },
  {
    name: "Aman Verma",
    company: "E-commerce Brand",
    initials: "AV",
    approved: false,
    review:
      "Highly recommended. The attention to detail, clean development, and overall quality made the entire experience smooth and professional.",
  },
];

const demos = [
  {
    name: "GharBuddy",
    icon: Home,
    title: "Find a home service",
    task: "Search for home cleaning and explore the options for booking a visit or requesting instant help.",
    href: "https://gharbuddy.aetheraisolutions.in/",
  },
  {
    name: "BharatRail AI",
    icon: Train,
    title: "Ask a travel question",
    task: "Open the AI Copilot and ask “What’s the difference between RAC and a waitlisted ticket?”",
    href: "https://bharatrail-ai.vercel.app/",
  },
  {
    name: "Aether AI Council",
    icon: Brain,
    title: "Compare two ideas",
    task: "Ask “Should my shop start with a website or a mobile app?” and see how five AI agents weigh the options.",
    href: "https://ai.aetheraisolutions.in",
  },
];

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const card = "group relative flex h-full min-w-0 flex-col rounded-[30px] border border-white/[0.14] bg-white/[0.055] bg-gradient-to-br from-amber-200/[0.08] via-transparent to-emerald-100/[0.03] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors duration-300 hover:border-amber-200/40 hover:bg-white/[0.075] motion-safe:transition-[transform,background-color,border-color] motion-safe:hover:-translate-y-1 sm:p-8";

function ClientReview({ item }: { item: Testimonial }) {
  const { name, company, initials, review, rating } = item;
  return (
    <figure className={card}>
      <div className="mb-5 flex h-10 items-center gap-4">
        <span aria-hidden="true" className="h-10 font-serif text-7xl leading-none text-amber-200">&ldquo;</span>
        <span aria-hidden="true" className="h-px grow bg-gradient-to-r from-amber-200/40 to-transparent" />
        {rating !== undefined && (
          <span className="rounded-full border border-amber-200/20 bg-amber-200/10 px-3 py-1 text-sm font-semibold text-amber-200">
            <span aria-hidden="true">{"★".repeat(rating)}</span>
            <span className="sr-only">{rating} out of 5 stars</span>
          </span>
        )}
      </div>
      <blockquote className="mb-8 grow text-base leading-8 text-gray-200 sm:text-lg lg:text-base xl:text-lg">
        <p>{review}</p>
      </blockquote>
      <figcaption className="relative flex items-center gap-4 border-t border-white/10 pt-6">
        <span aria-hidden="true" className="absolute -top-px left-0 h-px w-12 bg-gradient-to-r from-amber-300 to-amber-100/50 motion-safe:transition-[width] motion-safe:duration-500 group-hover:w-full" />
        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-amber-200/25 bg-amber-200/10 text-sm font-bold text-amber-200">{initials}</span>
        <span>
          <span className="block font-semibold text-white">{name}</span>
          <span className="mt-1 block text-sm text-gray-300">{company}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const approved = testimonials.filter(item => item.approved);
  const showReviews = approved.length > 0;
  const layout = approved.length === 1
    ? "mx-auto max-w-2xl"
    : approved.length === 2
      ? "mx-auto max-w-4xl md:grid-cols-2"
      : "lg:grid-cols-3";

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.055),transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
          <p className="mb-4 flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.26em] text-amber-300">
            <span aria-hidden="true" className="h-px w-8 bg-amber-300/50" />
            {showReviews ? "Client experiences" : "Live Products"}
            <span aria-hidden="true" className="h-px w-8 bg-amber-300/50" />
          </p>
          <h2 id="testimonials-heading" className="text-balance text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            {showReviews ? "Working with Aether," : "Experience Our"}
            <span className="inline-block bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text pb-1 text-transparent">
              {showReviews ? "in their words." : "Technology."}
            </span>
          </h2>
        </div>
        <div className={`grid grid-cols-1 gap-6 ${layout}`}>
          {showReviews ? approved.map(item => (
            <ClientReview key={item.name} item={item} />
          )) : demos.map(({ name, icon: Icon, title, task, href }) => (
            <article key={name} className={card}>
              <div className="flex items-center gap-3 font-semibold text-amber-200">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-amber-200/20 bg-amber-200/10">
                  <Icon aria-hidden="true" size={22} />
                </span>
                {name}
              </div>
              <h3 className="mt-6 text-2xl font-bold tracking-tight">{title}</h3>
              <p className="mb-6 mt-3 grow leading-7 text-gray-300">{task}</p>
              <div className="border-t border-white/10 pt-4">
                <a href={href} target="_blank" rel="noopener noreferrer" className={`${focus} inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-amber-200 hover:text-white`}>
                  Open {name}<span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/contact" className={`${focus} group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-200`}>
            Discuss your project
            <ArrowRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
