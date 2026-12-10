# Indresh Verma — Senior Frontend Engineer Portfolio

**Live Site:** [https://indresh-verma.vercel.app](https://indresh-verma.vercel.app)

A dynamic, full-stack developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Shadcn UI**, **Drizzle ORM**, and **Neon Serverless PostgreSQL**.

---

## Overview

`indresh-portfolio` showcases production frontend and full-stack engineering work, technical writing, career experience, and direct contact workflows in a fast, accessible interface. Content is backed by **Neon PostgreSQL** via **Drizzle ORM**, using Next.js Cache Components (`"use cache"`, `cacheLife`, `cacheTag`) for fast reads and immediate on-demand revalidation after admin updates.

---

## Key Features

- **Dynamic Neon DB-Driven Projects**:
  - Featured projects grid on `/` and full archive at `/projects` with instant category filtering (`All`, `Frontend`, `Full Stack`, `AI`).
  - Interactive Case Study modals rendering rich Markdown (`MarkdownContent`), tech stack badges, live demo links, and GitHub repository links.
- **API-Driven Blog Slider**:
  - Smooth horizontal article carousel powered by `embla-carousel-react` and `/api/blogs`.
  - Automatically fetches from an external blog API when `NEXT_PUBLIC_BLOG_API_URL` is configured, or falls back to internal Neon PostgreSQL blog posts rendered at `/blog/[slug]`.
- **Server Action Contact Form**:
  - Validated with `zod` (`submitContactMessage`), persists submissions directly to Neon PostgreSQL (`messages` table), and provides instant toast feedback via `sonner`.
- **Light & Dark Theme Support**:
  - Zero-flash initial theme detection script in `src/app/layout.tsx` paired with an interactive `ThemeToggle` in the navigation bar.
- **Dedicated Resume View**:
  - Clean, print-friendly resume route at `/resume` with one-click print/PDF export.
- **Password-Protected Admin Dashboard (`/admin`)**:
  - Cookie-authenticated session (`ADMIN_PASSWORD` verified with `crypto.timingSafeEqual` and stored in an `httpOnly` cookie).
  - Tabbed Shadcn UI workspace:
    - **Manage Projects**: Table of all Neon DB projects with inline **Featured** toggle switches, Edit modal, Delete confirmation, and an **Add New Project** modal.
    - **Manage Blogs**: Create and delete internal Markdown blog posts in Neon DB (with status detection when `NEXT_PUBLIC_BLOG_API_URL` is active).
    - **Inbox Messages**: View all contact form submissions saved in Neon DB with timestamps and quick email actions.

---

## Tech Stack

### Frontend
- **Framework:** Next.js 16.5 (App Router, Cache Components, Partial Prefetching)
- **Library:** React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`, `tw-animate-css`)
- **UI Primitives:** Shadcn UI (`base-nova` style on `@base-ui/react`)
- **Notifications:** Sonner (`sonner`)

### Backend & Database
- **API & Mutations:** Next.js Server Actions (`src/app/actions/portfolio.ts`) & Route Handlers (`src/app/api/*`)
- **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`)
- **ORM & Migrations:** Drizzle ORM (`drizzle-orm`) & Drizzle Kit (`drizzle-kit`)
- **Validation:** Zod (`zod`)

### Carousel & Icons
- **Carousel:** Embla Carousel (`embla-carousel-react`)
- **Icons:** Lucide React (`lucide-react`) & custom inline brand SVGs

### Deployment
- **Hosting:** Vercel (`https://indresh-verma.vercel.app`)

---

## Project Structure

```text
indresh-portfolio/
├── drizzle.config.ts              # Drizzle Kit configuration (PostgreSQL)
├── next.config.ts                 # Next.js config (cacheComponents, turbopack)
├── components.json                # Shadcn UI configuration (base-nova)
├── package.json
├── public/                        # Static SVG assets & favicon.svg
└── src/
    ├── app/
    │   ├── actions/
    │   │   └── portfolio.ts       # Server Actions (auth, projects, blogs, contact)
    │   ├── admin/
    │   │   └── page.tsx           # Password-protected Admin Dashboard
    │   ├── api/
    │   │   ├── blogs/route.ts     # Blog feed endpoint (external API or Neon DB)
    │   │   └── projects/route.ts  # Projects query endpoint
    │   ├── blog/[slug]/
    │   │   └── page.tsx           # Internal Markdown blog post view
    │   ├── projects/
    │   │   └── page.tsx           # Full projects archive page
    │   ├── resume/
    │   │   └── page.tsx           # Printable resume page
    │   ├── globals.css            # Tailwind v4 theme tokens & base styles
    │   ├── icon.svg               # Custom "IV" monogram SVG app icon
    │   ├── layout.tsx             # Root layout, Geist fonts, metadata & theme script
    │   └── page.tsx               # Portfolio homepage
    ├── components/
    │   ├── admin/                 # AdminLoginCard, AdminDashboard, CRUD tabs
    │   ├── portfolio/             # Hero, Projects, Experience, BlogSlider, Contact, Navbar
    │   └── ui/                    # Shadcn UI primitives (Button, Card, Dialog, Tabs, Switch, Table...)
    ├── db/
    │   ├── index.ts               # Neon HTTP + Drizzle client
    │   ├── schema.ts              # PostgreSQL tables: projects, blogs, messages
    │   └── seed.ts                # Idempotent seed script for sample projects & blogs
    └── lib/
        ├── admin-auth.ts          # Timing-safe admin cookie authentication helpers
        ├── blogs.ts               # DB queries & external blog API normalizer
        ├── projects.ts            # Cached Neon DB project queries
        └── utils.ts               # cn() & slugify() utilities
```

---

## Local Setup & Installation

### 1. Prerequisites
- **Node.js** 20+ and **npm**
- A **Neon PostgreSQL** database connection string

### 2. Clone & Install Dependencies

```bash
git clone https://github.com/indresh/indresh-portfolio.git
cd indresh-portfolio
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# Required: Neon PostgreSQL connection string
DATABASE_URL="postgresql://<user>:<password>@<host>/<database>?sslmode=require"

# Required for /admin login: Admin dashboard password
ADMIN_PASSWORD="your-strong-admin-password"

# Optional: External blog API endpoint (JSON feed).
# Leave unset to serve internal blog posts from Neon PostgreSQL.
NEXT_PUBLIC_BLOG_API_URL=""
```

### 4. Push Database Schema & Seed Data

Push the Drizzle schema to your Neon PostgreSQL database:

```bash
npx drizzle-kit push
```

*(Optional)* Seed sample projects and blog posts:

```bash
npm run db:seed
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser, and visit [http://localhost:3000/admin](http://localhost:3000/admin) to sign in with `ADMIN_PASSWORD`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the codebase |
| `npm run db:push` | Push Drizzle schema changes to Neon PostgreSQL |
| `npm run db:seed` | Upsert sample projects and blogs into Neon DB |
| `npm run db:studio` | Launch Drizzle Studio to inspect database tables |

---

## Deployment Guide (Vercel)

1. **Push to GitHub**: Ensure your repository is pushed to GitHub.
2. **Import Project in Vercel**: Connect the repository in the [Vercel Dashboard](https://vercel.com/new).
3. **Add Environment Variables**: In **Project Settings → Environment Variables**, configure:
   - `DATABASE_URL` — Your production Neon PostgreSQL connection string
   - `ADMIN_PASSWORD` — Strong password for `/admin` authentication
   - `NEXT_PUBLIC_BLOG_API_URL` *(optional)* — External blog JSON API URL if not using internal Neon DB blogs
4. **Provision Schema**: Run `npx drizzle-kit push` against your production `DATABASE_URL` before or right after the first deploy so the `projects`, `blogs`, and `messages` tables exist.
5. **Deploy**: Trigger a deployment — Vercel will run `next build` and serve the portfolio at your production domain (`https://indresh-verma.vercel.app`).
