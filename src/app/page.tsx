import { Suspense } from "react";
import { getProjectsFromDb } from "@/lib/projects";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { BlogSliderSection } from "@/components/portfolio/BlogSliderSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";

async function FeaturedProjects() {
  const featuredProjects = await getProjectsFromDb({ featured: true });
  return <ProjectsSection projects={featuredProjects} maxItems={6} showViewAll />;
}

function ProjectsSectionSkeleton() {
  return (
    <section id="projects" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-56 animate-pulse rounded bg-muted" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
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

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <Suspense fallback={<ProjectsSectionSkeleton />}>
          <FeaturedProjects />
        </Suspense>
        <ExperienceSection />
        <BlogSliderSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
