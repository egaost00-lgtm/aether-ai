"use client";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "AWS",
  "AWS Amplify",
  "Supabase",
  "Vercel",
];

export default function Trusted() {
  return (
    <section
      className="relative overflow-hidden border-y
      border-white/10 bg-[#050A11] py-16 md:py-20"
    >
      {/* Background glow */}

      <div
        className="pointer-events-none absolute inset-0
        bg-[radial-gradient(ellipse_at_center,rgba(80,232,223,0.06),transparent_75%)]"
      />

      {/* Heading */}

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-[#50e8df]/40" />

          <p
            className="text-xs font-semibold uppercase
            tracking-[0.3em] text-[#50e8df]"
          >
            Technology Stack
          </p>

          <div className="h-px w-10 bg-[#50e8df]/40" />
        </div>

        <h2
          className="mt-5 text-3xl font-semibold
          tracking-tight text-white md:text-5xl"
        >
          Engineered with
          <span className="text-[#50e8df]">
            {" "}modern technology.
          </span>
        </h2>

        <p
          className="mx-auto mt-5 max-w-2xl
          text-sm leading-7 text-slate-400 md:text-base"
        >
          We build intelligent software, AI applications
          and cloud platforms using technologies selected
          for your business needs.
        </p>
      </div>

      {/* Technology showcase */}

      <div
        className="relative mx-auto mt-12
        max-w-7xl overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-y-0
          left-0 z-10 w-16 bg-gradient-to-r
          from-[#050A11] to-transparent md:w-32"
        />

        <div
          className="pointer-events-none absolute inset-y-0
          right-0 z-10 w-16 bg-gradient-to-l
          from-[#050A11] to-transparent md:w-32"
        />

        <div className="aether-tech-track flex w-max">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center
              gap-6 pr-6 md:gap-10 md:pr-10"
            >
              {technologies.map((technology) => (
                <div
                  key={technology}
                  className="group flex shrink-0
                  items-center gap-3 rounded-2xl
                  border border-white/10
                  bg-white/[0.035] px-7 py-5
                  transition-colors duration-300
                  hover:border-[#50e8df]/40
                  hover:bg-[#50e8df]/[0.06]"
                >
                  <span
                    className="h-2 w-2 rounded-full
                    bg-[#50e8df]
                    shadow-[0_0_12px_#50e8df]"
                  />

                  <span
                    className="whitespace-nowrap
                    text-base font-semibold
                    text-slate-300 transition-colors
                    group-hover:text-white md:text-xl"
                  >
                    {technology}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}