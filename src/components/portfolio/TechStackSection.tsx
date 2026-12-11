import type { SVGProps } from "react";

interface TechItem {
  name: string;
  accent: string;
  icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "React 19",
    accent: "text-[#0D9488]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    accent: "text-[#111827]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9 16V8l7.5 10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8v4.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    accent: "text-[#059669]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        <rect x="3" y="3" width="18" height="18" rx="3.5" />
        <path d="M7.5 10.5h4.5M9.75 10.5v6.5" strokeLinecap="round" />
        <path
          d="M17 11.4c-.5-.5-1.2-.7-1.9-.7-1.1 0-1.8.55-1.8 1.4 0 .95.75 1.25 1.9 1.6 1.15.35 1.85.7 1.85 1.65 0 .95-.8 1.55-2 1.55-.85 0-1.65-.28-2.2-.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    accent: "text-[#0D9488]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6.5 10.5c.8-2.4 2.4-3.6 4.8-3.6 2.8 0 3.3 2 4.7 2.4 1 .3 1.9-.1 2.7-1.1-.8 2.4-2.4 3.6-4.8 3.6-2.8 0-3.3-2-4.7-2.4-1-.3-1.9.1-2.7 1.1Z" />
        <path d="M3.5 16.5c.8-2.4 2.4-3.6 4.8-3.6 2.8 0 3.3 2 4.7 2.4 1 .3 1.9-.1 2.7-1.1-.8 2.4-2.4 3.6-4.8 3.6-2.8 0-3.3-2-4.7-2.4-1-.3-1.9.1-2.7 1.1Z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    accent: "text-[#059669]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" {...props}>
        <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4l8-4.6Z" />
        <path d="M9.5 14.8v-4.2l5 4.2v-4.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    accent: "text-[#0D9488]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
        <path d="M5 6.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" />
        <path d="M5 11.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" />
      </svg>
    ),
  },
  {
    name: "Neon DB",
    accent: "text-[#059669]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <path d="M8.5 16V8l7 8V8" />
      </svg>
    ),
  },
  {
    name: "Drizzle ORM",
    accent: "text-[#EA580C]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
        <path d="M7 15.5 10.5 8.5M12 16l3.5-7M16.5 15.5l2-4" />
        <circle cx="6.5" cy="16.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Redux",
    accent: "text-[#EA580C]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" {...props}>
        <path d="M14.5 7.5a3.5 3.5 0 0 0-6.2 1.2c-.8 2.4.5 5.3 2.8 6.4" />
        <path d="M9.5 16.5a3.5 3.5 0 0 0 6.2-1.2c.8-2.4-.5-5.3-2.8-6.4" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Git & GitHub",
    accent: "text-[#F97316]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="7" cy="6.5" r="2" />
        <circle cx="7" cy="17.5" r="2" />
        <circle cx="17" cy="10.5" r="2" />
        <path d="M7 8.5v7M9 6.5h4.5a3.5 3.5 0 0 1 3.5 3.5v-.5" />
      </svg>
    ),
  },
  {
    name: "Vercel",
    accent: "text-[#111827]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 4.5 21 19.5H3L12 4.5Z" />
      </svg>
    ),
  },
  {
    name: "Playwright",
    accent: "text-[#059669]",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4.5 6.5c3.5-1.5 7-1.5 10.5 0v5.5c0 3.5-2.3 6.2-5.25 7.25C6.8 18.2 4.5 15.5 4.5 12V6.5Z" />
        <path d="M15 9.5c2-.5 3.5-.2 4.5.5v3.5c0 2.5-1.3 4.4-3.2 5.2" />
      </svg>
    ),
  },
];

export function TechStackSection() {
  return (
    <section id="skills" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FDF4F0] px-6 py-14 sm:px-10 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              Technical Stack
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="brand-gradient-text">Tools &amp; Technologies</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Battle-tested frameworks, databases, and developer tooling I use
              to ship reliable, high-speed web applications.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TECH_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="group flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 bg-white p-4 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200/80 hover:shadow-md"
                >
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-lg bg-[#FAFAFA] transition-transform duration-200 group-hover:scale-110 ${item.accent}`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <span className="text-xs font-semibold text-[#111827]">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
