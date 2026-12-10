import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProjectsFromDb } from "@/lib/projects";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { Footer } from "@/components/portfolio/Footer";

async function AllProjectsList() {
  const projects = await getProjectsFromDb();
  return (
    <ProjectsSection
      projects={projects}
      showViewAll={false}
      title="All Projects"
      subtitle="Complete archive of frontend architectures, full-stack platforms, and AI developer tools."
    />
  );
}

function ProjectsFallback() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-96 animate-pulse rounded-xl border border-border bg-muted/40"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>

        <Suspense fallback={<ProjectsFallback />}>
          <AllProjectsList />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
