import { config } from "dotenv";
import { sql } from "drizzle-orm";
import type { NewBlog, NewProject } from "./schema";

// Load environment variables before importing the database client
config({ path: ".env.local" });
config({ path: ".env" });

const seedProjects: NewProject[] = [
  {
    title: "CommercePulse — E-Commerce Dashboard",
    slug: "ecommerce-dashboard",
    category: "Full Stack",
    shortDescription:
      "Real-time merchant analytics and order operations platform handling 50k+ daily events with sub-100ms filter interactions and optimistic fulfillment workflows.",
    caseStudy: `## Overview
CommercePulse was built to replace fragmented spreadsheet reporting with a unified, real-time command center for high-volume D2C brands.

## Architecture & Key Decisions
- **Streaming Server Components**: Initial KPI summaries and revenue cohorts render on the server via Next.js App Router while live order streams hydrate incrementally.
- **Database & Query Optimization**: Indexed PostgreSQL aggregations in Neon with composite indexes on \`(created_at, status)\` reduced p95 dashboard load times from 1.8s to 140ms.
- **Optimistic Mutations**: Order status transitions, bulk refunds, and inventory adjustments update immediately in the UI with automatic rollback on server rejection.

## Outcomes
- **42% faster** order triage workflow for operations teams.
- **99.98% uptime** across peak flash-sale traffic spikes.
- Lighthouse Performance score of **98** on desktop and **94** on mobile.`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Tailwind CSS",
      "Recharts",
    ],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://commercepulse.example.com",
    githubUrl: "https://github.com/indresh/commercepulse-dashboard",
    featured: true,
    displayOrder: 1,
  },
  {
    title: "SynthFlow — AI Content Generator",
    slug: "ai-content-generator",
    category: "AI",
    shortDescription:
      "Multi-model AI writing and brand-voice studio featuring token-by-token streaming, inline semantic diffs, and structured tone presets for product teams.",
    caseStudy: `## Overview
SynthFlow enables marketing and product engineering teams to generate release notes, landing copy, and technical documentation aligned with strict brand guidelines.

## Engineering Highlights
- **Streaming Edge Pipeline**: Implemented SSE-based token streaming using the Vercel AI SDK with abort-controller cancellation and automatic retry backoff.
- **Rich Diff Editor**: Built a custom prose diff viewer allowing writers to accept, reject, or regenerate individual paragraphs without losing context.
- **Prompt Versioning & Guardrails**: Stored versioned system prompts and output schemas in PostgreSQL with Zod validation for structured JSON generations.

## Outcomes
- Reduced content drafting turnaround by **65%** across pilot teams.
- Maintained **< 350ms** time-to-first-token across streamed completions.`,
    techStack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Vercel AI SDK",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://synthflow.example.com",
    githubUrl: "https://github.com/indresh/synthflow-ai",
    featured: true,
    displayOrder: 2,
  },
  {
    title: "Kinetix — Task Management App",
    slug: "task-management-app",
    category: "Full Stack",
    shortDescription:
      "Keyboard-first sprint and issue tracker inspired by Linear, featuring an instant Cmd+K command palette, virtualized Kanban lanes, and optimistic state sync.",
    caseStudy: `## Overview
Kinetix is a high-velocity task management workspace engineered for zero-latency feel, even with thousands of issues loaded in a single project board.

## Engineering Highlights
- **Virtualized Boards & Lists**: Used windowing for large backlog views so 2,500+ issue cards scroll smoothly at a locked 60fps.
- **Global Command Engine**: Implemented a composable \`Cmd+K\` action registry supporting fuzzy search, keyboard shortcuts (\`C\` to create, \`S\` to set status), and batch mutations.
- **Transactional Persistence**: Backed by Drizzle ORM and Neon Postgres with strict schema validation and conflict-safe ordering indices.

## Outcomes
- **0ms perceived mutation latency** via optimistic UI state reconciliation.
- Complete keyboard accessibility across every board, modal, and filter menu.`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "dnd-kit",
      "Tailwind CSS",
    ],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://kinetix.example.com",
    githubUrl: "https://github.com/indresh/kinetix-tasks",
    featured: true,
    displayOrder: 3,
  },
  {
    title: "PrismUI — Accessible Design System",
    slug: "prism-design-system",
    category: "Frontend",
    shortDescription:
      "Multi-brand React 19 component library built on unstyled accessibility primitives, CSS custom property design tokens, and automated visual regression CI.",
    caseStudy: `## Overview
PrismUI standardizes UI engineering across multiple web applications with 40+ composable primitives, strict WAI-ARIA compliance, and tree-shakeable ESM bundles.

## Engineering Highlights
- **Token-Driven Theming**: Designed a two-tier CSS variable architecture (primitive palette + semantic surface/intent tokens) supporting instant dark mode and white-label themes.
- **Zero-Runtime Styling**: Eliminated runtime CSS-in-JS overhead, cutting client JS bundle size by **34%** compared to legacy styled components.
- **Automated Quality Gates**: Integrated Storybook interaction tests, axe-core accessibility audits, and Playwright visual snapshots on every PR.

## Outcomes
- Adopted across **6 production web apps**, reducing UI bug reports by **51%**.`,
    techStack: [
      "React 19",
      "TypeScript",
      "Base UI",
      "Tailwind CSS",
      "Storybook",
      "Playwright",
    ],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://prismui.example.com",
    githubUrl: "https://github.com/indresh/prism-ui",
    featured: true,
    displayOrder: 4,
  },
  {
    title: "EdgeFlag — Feature Flags & A/B Console",
    slug: "edgeflag-feature-flags",
    category: "Full Stack",
    shortDescription:
      "Low-latency feature flag management and progressive rollout platform with rule-based audience targeting, audit logs, and real-time SDK evaluation.",
    caseStudy: `## Overview
EdgeFlag gives engineering teams safe progressive delivery with deterministic user bucketing, instant kill switches, and experiment conversion tracking.

## Engineering Highlights
- **Deterministic MurmurHash Bucketing**: Ensures consistent percentage rollouts across edge middleware, server components, and browser clients without layout flicker.
- **Rule Builder UI**: Built a recursive, type-safe condition builder supporting nested AND/OR segments, semver comparisons, and instant dry-run previews.
- **Audit Trail**: Every flag toggle and rollout change records actor metadata and JSON diffs in PostgreSQL for compliance visibility.

## Outcomes
- Sub-15ms flag evaluation overhead in Next.js server rendering pipelines.`,
    techStack: [
      "Next.js",
      "TypeScript",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "Tailwind CSS",
    ],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://edgeflag.example.com",
    githubUrl: "https://github.com/indresh/edgeflag",
    featured: true,
    displayOrder: 5,
  },
  {
    title: "PRLens — AI Code Review Assistant",
    slug: "prlens-ai-code-review",
    category: "AI",
    shortDescription:
      "Developer workbench and GitHub PR analyzer that detects React re-render traps, bundle bloat, and N+1 database queries before code hits production.",
    caseStudy: `## Overview
PRLens augments human code reviews by pairing static AST analysis with targeted LLM reasoning focused on frontend performance and data-fetching safety.

## Engineering Highlights
- **AST-First Context Extraction**: Uses TypeScript compiler APIs to extract changed component trees, hook dependency arrays, and SQL/ORM queries rather than feeding raw noisy diffs.
- **Actionable Inline Annotations**: Maps findings directly to diff hunk line numbers with concrete refactor patches.
- **Cost & Latency Controls**: Batches file analysis asynchronously and caches unchanged module summaries by content hash.

## Outcomes
- Caught **120+ performance regressions** (accidental client boundaries, unindexed queries, oversized barrel imports) during pre-merge review.`,
    techStack: [
      "Next.js",
      "TypeScript",
      "TypeScript Compiler API",
      "OpenAI API",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    thumbnailUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    liveUrl: "https://prlens.example.com",
    githubUrl: "https://github.com/indresh/prlens",
    featured: false,
    displayOrder: 6,
  },
];

const seedBlogs: NewBlog[] = [
  {
    title: "React 19 Server Components & Concurrent Rendering Under the Hood",
    slug: "react-19-server-components-concurrent-rendering",
    excerpt:
      "A deep dive into how React Server Components serialize the component tree, where the client boundary actually lives, and how Transitions keep UIs responsive under heavy state updates.",
    content: `## Rethinking the Component Boundary

React Server Components (RSC) fundamentally change where component execution happens, not by replacing client interactivity, but by letting us keep data fetching, markdown parsing, and heavy dependencies entirely off the browser bundle.

When a Server Component renders, React produces a lightweight **RSC Payload**—a streamed, JSON-like representation of host elements and references to Client Component chunks—rather than shipping component source code to the client.

## Designing Clean Server/Client Splits

The most common pitfall in large codebases is marking a high-level layout or provider with \`"use client"\` and inadvertently pulling an entire subtree into the client bundle.

\`\`\`tsx
// ServerWrapper.tsx (Server Component)
import { ClientFilterBar } from "./ClientFilterBar";
import { ProjectGrid } from "./ProjectGrid";

export async function ProjectsSection({ category }: { category?: string }) {
  const projects = await getProjectsByCategory(category);

  return (
    <section>
      <ClientFilterBar initialCategory={category} />
      <ProjectGrid projects={projects} />
    </section>
  );
}
\`\`\`

Notice the pattern: keep interactive leaves small and pass server-rendered children as \`children\` or props through Client Components when wrapping layout chrome.

## Using \`useTransition\` for Non-Blocking UI Updates

With React 19, async actions inside \`startTransition\` let you keep navigation and filter interactions interruptible. Instead of locking the input while a heavy list re-renders or a server action resolves, React keeps the urgent UI responsive and exposes \`isPending\` cleanly.`,
    coverImage:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Architecture", "Performance"],
    readTime: "7 min read",
    publishedAt: new Date("2026-11-18T10:00:00Z"),
  },
  {
    title: "Next.js App Router Caching: Mental Models, Revalidation, and Streaming",
    slug: "nextjs-app-router-caching-streaming",
    excerpt:
      "Demystifying Next.js caching layers, Suspense boundaries, and granular tag-based revalidation so dynamic full-stack apps stay fast without serving stale data.",
    content: `## Why Caching Bugs Happen

Most caching surprises in Next.js come from conflating **build-time static generation**, **request-level memoization**, and **data cache revalidation**. Having a clear mental model of each boundary prevents both accidental stale reads and accidental dynamic opt-outs.

## Streaming Slow Data Without Blocking First Paint

Never let a slow secondary query delay your primary above-the-fold content. Wrap independent async Server Components in \`<Suspense>\` boundaries so the shell and critical content stream immediately:

\`\`\`tsx
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <main className="space-y-8">
      <HeroSummary />
      <Suspense fallback={<MetricsSkeleton />}>
        <RevenueBreakdown />
      </Suspense>
    </main>
  );
}
\`\`\`

## Granular Invalidation with Cache Tags

Instead of invalidating entire route trees with broad \`revalidatePath("/")\` calls, prefer tag-based invalidation around domain entities (e.g., \`projects\`, \`blog-posts\`). When an admin updates a project case study, only queries tagged with that slug or collection recompute on the next request.`,
    coverImage:
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=1200&q=80",
    tags: ["Next.js", "React", "Full Stack"],
    readTime: "8 min read",
    publishedAt: new Date("2026-10-29T10:00:00Z"),
  },
  {
    title: "Type-Level TypeScript: Building End-to-End Safe APIs Without Codegen",
    slug: "type-level-typescript-safe-apis",
    excerpt:
      "Practical patterns for inferring database schemas, discriminated API responses, and form validation types from a single source of truth using Drizzle and TypeScript.",
    content: `## One Source of Truth From Postgres to JSX

Duplicating interfaces across database tables, API routes, and React components guarantees drift. With Drizzle ORM's \`$inferSelect\` and \`$inferInsert\` helpers paired with discriminated result unions, your UI components receive exact compile-time guarantees directly from your PostgreSQL schema.

\`\`\`ts
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };
\`\`\`

## Making Illegal States Unrepresentable

Rather than modeling loading, error, and success flags as three independent booleans (\`isLoading\`, \`isError\`, \`data\`), collapse UI state into a discriminated union. Exhaustive \`switch\` checks ensure every edge state is handled before shipping.

## \`satisfies\` Over Type Assertions

Use \`satisfies\` when defining configuration maps (such as project category badges or route metadata). You retain literal key inference for autocomplete while still enforcing the shared contract.`,
    coverImage:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80",
    tags: ["TypeScript", "Drizzle ORM", "DX"],
    readTime: "6 min read",
    publishedAt: new Date("2026-10-05T10:00:00Z"),
  },
  {
    title: "Frontend System Design: Architecting High-Frequency Real-Time Dashboards",
    slug: "frontend-system-design-realtime-dashboards",
    excerpt:
      "How to design client state, WebSocket batching, virtualization, and resilient error boundaries when rendering thousands of live updates per second in the browser.",
    content: `## The Real Bottleneck Isn't Network Bandwidth

When a live telemetry or trading dashboard receives 200+ events per second, triggering a React state update on every message saturates the main thread with reconciliation and layout recalculation.

## Four Pillars of High-Frequency UI Architecture

1. **Frame-Aligned Batching**: Buffer incoming socket events in a mutable queue and flush into React state at most once per \`requestAnimationFrame\` (or a 100ms window for analytics tables).
2. **Normalized Client Store**: Store entities by ID in a flat map and subscribe individual rows via fine-grained selectors so one row update doesn't re-render 500 sibling rows.
3. **DOM Virtualization**: Render only visible rows plus a small overscan buffer. Keeping active DOM nodes under ~300 keeps scrolling silky smooth.
4. **Backpressure & Tab Visibility**: Pause or downsample non-critical streams when \`document.visibilityState === "hidden"\` to preserve battery and CPU.

## Measuring What Users Feel

Track Interaction to Next Paint (INP) alongside long animation frames (LoAF) in production—not just initial page load—to catch state-update jank early.`,
    coverImage:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    tags: ["System Design", "Performance", "React"],
    readTime: "9 min read",
    publishedAt: new Date("2026-09-14T10:00:00Z"),
  },
  {
    title: "Scaling Design Systems: Tokens, Accessibility, and Zero-Runtime Styling",
    slug: "scaling-design-systems-tokens-accessibility",
    excerpt:
      "Lessons from building multi-product UI libraries: separating semantic design tokens, composing headless primitives, and automating accessibility verification in CI.",
    content: `## Why Component Libraries Rot

Most internal UI libraries fail in one of two ways: either props explode into 40 boolean flags to satisfy every product edge case, or styling overrides leak everywhere via fragile CSS specificity wars.

## Composition Over Configuration

Prefer headless primitives paired with compound components (\`Dialog.Root\`, \`Dialog.Trigger\`, \`Dialog.Content\`) over monolithic prop bags. Consumers get full layout flexibility while keyboard focus trapping, Escape handling, and ARIA relationships remain locked down inside the primitive.

## Semantic Tokens Make Themes Effortless

Avoid referencing raw color scales like \`slate-900\` directly inside components. Map components to semantic tokens (\`--surface-elevated\`, \`--text-muted\`, \`--border-subtle\`) so dark mode, high-contrast mode, or brand refreshes require updating one token layer rather than touching 80 component files.

## Automate A11y Early

Run \`axe-core\` assertions inside component tests and test keyboard-only navigation on every interactive widget before merging.`,
    coverImage:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    tags: ["System Design", "Frontend", "Accessibility"],
    readTime: "6 min read",
    publishedAt: new Date("2026-08-22T10:00:00Z"),
  },
];

async function seed() {
  const { blogs, db, projects } = await import("./index");

  console.log("Seeding Neon PostgreSQL database...");

  const insertedProjects = await db
    .insert(projects)
    .values(seedProjects)
    .onConflictDoUpdate({
      target: projects.slug,
      set: {
        title: sql`excluded.title`,
        category: sql`excluded.category`,
        shortDescription: sql`excluded.short_description`,
        caseStudy: sql`excluded.case_study`,
        techStack: sql`excluded.tech_stack`,
        thumbnailUrl: sql`excluded.thumbnail_url`,
        liveUrl: sql`excluded.live_url`,
        githubUrl: sql`excluded.github_url`,
        featured: sql`excluded.featured`,
        displayOrder: sql`excluded.display_order`,
      },
    })
    .returning({ id: projects.id, slug: projects.slug });

  console.log(`Upserted ${insertedProjects.length} projects.`);

  const insertedBlogs = await db
    .insert(blogs)
    .values(seedBlogs)
    .onConflictDoUpdate({
      target: blogs.slug,
      set: {
        title: sql`excluded.title`,
        excerpt: sql`excluded.excerpt`,
        content: sql`excluded.content`,
        coverImage: sql`excluded.cover_image`,
        tags: sql`excluded.tags`,
        readTime: sql`excluded.read_time`,
        publishedAt: sql`excluded.published_at`,
      },
    })
    .returning({ id: blogs.id, slug: blogs.slug });

  console.log(`Upserted ${insertedBlogs.length} blog posts.`);
  console.log("Database seed completed successfully.");
}

seed()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  });
