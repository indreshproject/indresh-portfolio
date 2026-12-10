import { Briefcase, Code2, Database, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Tech Mahindra",
    period: "2024 — Present",
    location: "India · Hybrid",
    highlights: [
      "Architected high-traffic React and Next.js App Router modules with Server Components, streaming Suspense boundaries, and granular route code-splitting.",
      "Eliminated redundant client polling and duplicate network waterfalls by introducing normalized caching and request deduplication patterns.",
      "Led frontend code reviews, accessibility audits (WCAG AA), and shared design-system adoption across cross-functional squads.",
    ],
    metrics: ["35% performance boost", "40% fewer API calls"],
  },
  {
    role: "Frontend Software Engineer",
    company: "Tech Mahindra",
    period: "2022 — 2024",
    location: "India",
    highlights: [
      "Engineered responsive enterprise dashboards and complex multi-step workflows using React, TypeScript, and Tailwind CSS.",
      "Built reusable accessible UI primitives and standardized form validation, cutting UI defect rates across releases.",
      "Collaborated closely with backend teams to define strict TypeScript API contracts and optimistic UI updates.",
    ],
    metrics: ["Type-safe UI architecture", "Component library lead"],
  },
];

const SKILL_GROUPS = [
  {
    label: "Frontend",
    icon: Code2,
    skills: [
      "React 19",
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Base UI",
      "HTML5 / CSS3",
      "Web Accessibility",
    ],
  },
  {
    label: "Backend & DB",
    icon: Database,
    skills: [
      "Node.js",
      "Server Actions",
      "REST APIs",
      "PostgreSQL",
      "Neon",
      "Drizzle ORM",
      "Zod",
    ],
  },
  {
    label: "Tools & Testing",
    icon: Wrench,
    skills: [
      "Git & GitHub",
      "Turbopack / Vite",
      "Playwright",
      "Vitest",
      "Storybook",
      "Vercel",
      "Chrome DevTools",
    ],
  },
] as const;

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Background
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Experience &amp; Technical Stack
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Over 4 years building maintainable frontend architecture, measurable
            Core Web Vitals wins, and end-to-end TypeScript applications.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative space-y-10 pl-7 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-border">
              {EXPERIENCES.map((exp) => (
                <div key={`${exp.company}-${exp.period}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-foreground bg-background"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                        <Briefcase className="size-3.5" />
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <Badge variant="outline" className="font-mono text-xs">
                      {exp.period}
                    </Badge>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {exp.metrics.map((metric) => (
                      <Badge
                        key={metric}
                        variant="secondary"
                        className="rounded-md font-medium"
                      >
                        {metric}
                      </Badge>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/50"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <Card key={group.label} className="border-border/80">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      <Icon className="size-4 text-foreground" />
                      {group.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="rounded-md px-2.5 py-1 text-xs font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
