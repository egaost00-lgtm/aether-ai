import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Testimonial = {
  name: string;
  company: string;
  initials: string;
  review: string;
  rating?: 1 | 2 | 3 | 4 | 5;
};

// Only include feedback approved for publication. Add rating only when supplied.
const testimonials: Testimonial[] = [
  {
    name: "Rahul Sharma",
    company: "Startup Founder",
    initials: "RS",
    review:
      "Aether AI Solutions delivered a premium website that exceeded our expectations. Fast, modern, and highly professional. The communication throughout the project was excellent.",
  },
  {
    name: "Priya Mehta",
    company: "Healthcare Clinic",
    initials: "PM",
    review:
      "Excellent communication and outstanding UI design. The website now feels premium, performs much better, and provides a significantly improved experience for our patients.",
  },
  {
    name: "Aman Verma",
    company: "E-commerce Brand",
    initials: "AV",
    review:
      "Highly recommended. The attention to detail, clean development, and overall quality made the entire experience smooth and professional.",
  },
];

export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#050505] py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.055),transparent_70%)]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
          <p className="mb-4 flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.26em] text-amber-300">
            <span aria-hidden="true" className="h-px w-8 bg-amber-300/50" />
            Client experiences
            <span aria-hidden="true" className="h-px w-8 bg-amber-300/50" />
          </p>
          <h2
            id="testimonials-heading"
            className="text-balance text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl"
          >
            Working with Aether,{" "}
            <span className="inline-block bg-gradient-to-r from-amber-300 via-amber-100 to-white bg-clip-text text-transparent">
              in their words.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map(({ name, company, initials, review, rating }) => (
            <figure
              key={name}
              className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[30px] border border-white/[0.14] bg-white/[0.055] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors duration-300 hover:border-amber-200/40 hover:bg-white/[0.075] motion-safe:transition-[transform,background-color,border-color] motion-safe:hover:-translate-y-1 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-amber-200/[0.08] via-transparent to-emerald-100/[0.03]"
              />

              <div className="mb-5 flex h-10 items-center gap-4">
                <span aria-hidden="true" className="h-10 font-serif text-7xl leading-none text-amber-200">
                  &ldquo;
                </span>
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
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-amber-200/25 bg-amber-200/10 text-sm font-bold text-amber-200">
                  {initials}
                </span>
                <span>
                  <span className="block font-semibold text-white">{name}</span>
                  <span className="mt-1 block text-sm text-gray-300">{company}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Discuss your project
            <ArrowRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
