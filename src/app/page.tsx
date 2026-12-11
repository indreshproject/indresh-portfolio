import { Suspense } from "react";
import { getProjectsFromDb } from "@/lib/projects";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { CtaBanner } from "@/components/portfolio/CtaBanner";
import { TechStackSection } from "@/components/portfolio/TechStackSection";
import { TestimonialsSection } from "@/components/portfolio/TestimonialsSection";
import { BlogSliderSection } from "@/components/portfolio/BlogSliderSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";

async function FeaturedProjects() {
  const featuredProjects = await getProjectsFromDb({ featured: true });
  return <ProjectsSection projects={featuredProjects} maxItems={6} showViewAll />;
}

function ProjectsSectionSkeleton() {
  return (
    <section id="projects" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FFF7ED] px-6 py-14 sm:px-10 sm:py-16 lg:px-12">
          <div className="mx-auto h-8 w-56 animate-pulse rounded-full bg-orange-200/60" />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-96 animate-pulse rounded-2xl border border-gray-100 bg-white/80"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <Suspense fallback={<ProjectsSectionSkeleton />}>
          <FeaturedProjects />
        </Suspense>
        <ExperienceSection />
        <CtaBanner
          heading="Have an exciting project or role in mind?"
          subheading="Let's build something fast and scalable with React, Next.js, and Neon PostgreSQL."
          ctaLabel="Get In Touch"
          ctaHref="/#contact"
        />
        <TechStackSection />
        <TestimonialsSection />
        <BlogSliderSection />
        <ContactSection />
        <CtaBanner
          heading="Ready to ship your next web application?"
          subheading="Available for Senior Frontend Engineering roles, architecture reviews, and full-stack Next.js builds."
          ctaLabel="Start a Conversation"
          ctaHref="/#contact"
        />
      </main>
      <Footer />
    </div>
  );
}
