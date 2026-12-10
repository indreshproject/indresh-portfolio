import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/portfolio/Navbar";
import { PrintResumeButton } from "@/components/portfolio/PrintResumeButton";
import { CONTACT_EMAIL } from "@/components/portfolio/HeroSection";
import { Footer } from "@/components/portfolio/Footer";

export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to Portfolio
            </Link>
            <PrintResumeButton />
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 shadow-xs sm:p-12 print:border-0 print:p-0 print:shadow-none">
            <header className="border-b border-border pb-6">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                Indresh Verma
              </h1>
              <p className="mt-1 text-base font-medium text-muted-foreground">
                Senior Frontend Engineer · React, Next.js, TypeScript, Tailwind CSS
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-3.5" />
                  {CONTACT_EMAIL}
                </span>
                <span>github.com/indresh</span>
                <span>linkedin.com/in/indresh-verma</span>
              </div>
            </header>

            <section className="mt-6 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Summary
              </h2>
              <p className="text-sm leading-relaxed text-foreground/90">
                Senior Frontend Engineer with 4+ years of experience designing and
                shipping scalable, accessible web applications. Proven track
                record improving runtime rendering performance by 35%, cutting
                redundant API traffic by 40%, and establishing type-safe UI
                architectures with React 19, Next.js App Router, and TypeScript.
              </p>
            </section>

            <section className="mt-8 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Experience
              </h2>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    Senior Frontend Engineer — Tech Mahindra
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    2024 — Present
                  </span>
                </div>
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>
                    Delivered a 35% performance improvement across enterprise
                    portals via React Server Components, streaming Suspense
                    boundaries, and bundle optimization.
                  </li>
                  <li>
                    Reduced API call volume by 40% using request deduplication,
                    granular tag-based caching, and normalized client state.
                  </li>
                  <li>
                    Led WCAG AA accessibility audits and design system adoption
                    across multiple product teams.
                  </li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    Frontend Software Engineer — Tech Mahindra
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    2022 — 2024
                  </span>
                </div>
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>
                    Built modular, responsive React and TypeScript interfaces
                    with Tailwind CSS and strict schema validation.
                  </li>
                  <li>
                    Migrated legacy client-rendered modules to Next.js App
                    Router with end-to-end TypeScript contracts.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mt-8 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Core Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  "React 19",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "Shadcn UI",
                  "PostgreSQL / Neon",
                  "Drizzle ORM",
                  "Zod",
                  "Playwright",
                  "Vitest",
                ].map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
