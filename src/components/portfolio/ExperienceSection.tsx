import {
  Briefcase,
  Database,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const EXPERIENCE_AND_STRENGTHS = [
  {
    eyebrow: "2024 — Present · Tech Mahindra",
    title: "Senior Frontend Engineer",
    description:
      "Architected high-traffic React 19 and Next.js App Router modules with Server Components, streaming Suspense, and request deduplication.",
    badge: "35% Perf Boost · -40% API Calls",
    icon: Briefcase,
    iconBg: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    eyebrow: "2022 — 2024 · Tech Mahindra",
    title: "Frontend Software Engineer",
    description:
      "Engineered responsive enterprise dashboards and multi-step workflows using React, TypeScript, and Tailwind CSS with strict API contracts.",
    badge: "Component Library Lead",
    icon: Layers,
    iconBg: "bg-[#FFF7ED] text-[#EA580C]",
  },
  {
    eyebrow: "Core Strength",
    title: "Performance Optimization",
    description:
      "Eliminating network waterfalls, optimizing bundle splitting, and tuning Core Web Vitals (LCP, INP, CLS) for instant user interactions.",
    badge: "Lighthouse 98+ Focus",
    icon: Gauge,
    iconBg: "bg-[#ECFDF5] text-[#0D9488]",
  },
  {
    eyebrow: "Core Strength",
    title: "Scalable Architecture",
    description:
      "Modular feature-based codebases, strict TypeScript type safety, and predictable state management built for multi-squad velocity.",
    badge: "End-to-End Type Safety",
    icon: ShieldCheck,
    iconBg: "bg-[#FFF7ED] text-[#EA580C]",
  },
  {
    eyebrow: "Core Strength",
    title: "Clean UI/UX & Accessibility",
    description:
      "Crafting intuitive interfaces with WCAG AA compliance, keyboard navigation, and reusable design-system primitives.",
    badge: "WCAG AA Compliant",
    icon: Sparkles,
    iconBg: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    eyebrow: "Core Strength",
    title: "Full-Stack Next.js & Neon DB",
    description:
      "Building resilient API routes, Server Actions, and serverless PostgreSQL schemas with Drizzle ORM, Zod validation, and edge caching.",
    badge: "Serverless Postgres",
    icon: Database,
    iconBg: "bg-[#FFF7ED] text-[#F97316]",
  },
] as const;

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#ECFDF5] px-6 py-14 sm:px-10 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#059669]">
              Experience &amp; Why Hire Me
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="brand-gradient-text">
                Proven Impact &amp; Engineering Strengths
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Over 4 years of production experience at Tech Mahindra combined
              with deep expertise in modern frontend architecture and full-stack
              Next.js delivery.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCE_AND_STRENGTHS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col rounded-xl border border-emerald-100/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-full bg-[#FAFAFA] px-3 py-1 text-[11px] font-semibold text-[#4B5563]">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
