import { Suspense } from "react";
import type { Metadata } from "next";
import { asc, desc } from "drizzle-orm";
import { blogs, db, messages, projects } from "@/db";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { AdminLoginCard } from "@/components/admin/AdminLoginCard";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard — Indresh Verma",
  description: "Protected portfolio administration dashboard.",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminGate() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return (
      <AdminLoginCard isConfigured={Boolean(process.env.ADMIN_PASSWORD)} />
    );
  }

  const [projectRows, blogRows, messageRows] = await Promise.all([
    db
      .select()
      .from(projects)
      .orderBy(asc(projects.displayOrder), desc(projects.createdAt)),
    db.select().from(blogs).orderBy(desc(blogs.publishedAt)),
    db.select().from(messages).orderBy(desc(messages.createdAt)),
  ]);

  const externalBlogApiUrl =
    process.env.NEXT_PUBLIC_BLOG_API_URL?.trim() || null;

  return (
    <AdminDashboard
      projects={projectRows}
      blogs={blogRows}
      messages={messageRows}
      externalBlogApiUrl={externalBlogApiUrl}
    />
  );
}

function AdminFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between border-b border-border/70 pb-6">
        <div className="space-y-2">
          <div className="h-3.5 w-32 animate-pulse rounded bg-muted" />
          <div className="h-8 w-56 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-9 w-28 animate-pulse rounded-lg bg-muted" />
      </div>
      <div className="h-10 w-80 animate-pulse rounded-xl bg-muted" />
      <div className="h-72 w-full animate-pulse rounded-xl border border-border bg-muted/40" />
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Suspense fallback={<AdminFallback />}>
          <AdminGate />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
