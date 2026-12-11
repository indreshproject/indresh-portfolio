"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Cpu, ExternalLink, Layers, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/portfolio/SocialIcons";
import type { Project } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MediaThumbnail } from "@/components/portfolio/MediaThumbnail";
import { MarkdownContent } from "@/components/portfolio/MarkdownContent";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Frontend", "Full Stack", "AI"] as const;

interface ProjectsSectionProps {
  projects: Project[];
  maxItems?: number;
  showViewAll?: boolean;
  title?: string;
  subtitle?: string;
}

function getCategoryIcon(category: string) {
  const normalized = category.toLowerCase();
  if (normalized === "ai") return Sparkles;
  if (normalized === "full stack") return Cpu;
  return Layers;
}

export function ProjectsSection({
  projects,
  maxItems,
  showViewAll = true,
  title = "Featured Projects",
  subtitle = "Production applications, design systems, and AI tooling built for speed, reliability, and clarity.",
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const matching =
      activeCategory === "All"
        ? projects
        : projects.filter(
            (project) =>
              project.category.toLowerCase() === activeCategory.toLowerCase()
          );

    return typeof maxItems === "number" ? matching.slice(0, maxItems) : matching;
  }, [activeCategory, maxItems, projects]);

  return (
    <section id="projects" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FFF7ED] px-6 py-14 sm:px-10 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              Selected Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="brand-gradient-text">{title}</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              {subtitle}
            </p>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-orange-200/70 bg-white/90 p-1.5 shadow-xs"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-[#EA580C] text-white shadow-xs"
                        : "text-[#4B5563] hover:bg-[#FFF7ED] hover:text-[#111827]"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-orange-200 bg-white/80 p-12 text-center">
              <p className="text-sm font-semibold text-[#111827]">
                No projects found in &ldquo;{activeCategory}&rdquo;.
              </p>
              <p className="mt-1 text-sm text-[#4B5563]">
                Try selecting another category or view the full archive.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const visibleStack = project.techStack.slice(0, 4);
                const extraStackCount = project.techStack.length - visibleStack.length;
                const CategoryIcon = getCategoryIcon(project.category);

                return (
                  <article
                    key={project.id}
                    className="group flex flex-col rounded-2xl border border-gray-100/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="overflow-hidden rounded-xl border border-gray-100">
                      <MediaThumbnail
                        src={project.thumbnailUrl}
                        alt={project.title}
                        fallbackLabel={project.title}
                      />
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold text-[#059669]">
                        <CategoryIcon className="size-3.5" />
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 line-clamp-1 text-lg font-bold tracking-tight text-[#111827]">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-gray-100 bg-[#FAFAFA] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563]"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraStackCount > 0 && (
                        <span className="rounded-md border border-gray-100 bg-[#FAFAFA] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563]">
                          +{extraStackCount}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] transition-colors hover:text-[#047857]"
                          >
                            Live Demo
                            <ArrowRight className="size-3.5" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
                          >
                            <GitHubIcon className="size-3.5" />
                            GitHub
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] transition-all duration-200 hover:border-[#EA580C]/40 hover:bg-[#FFF7ED] hover:text-[#EA580C]"
                      >
                        <BookOpen className="size-3.5" />
                        Case Study
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {showViewAll && (
            <div className="mt-10 flex justify-center">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#059669] px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-md"
              >
                View All Projects
                <ArrowRight className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-w-3xl bg-white text-[#111827]">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="rounded-full bg-[#ECFDF5] text-[#059669] hover:bg-[#ECFDF5]">
                    {selectedProject.category}
                  </Badge>
                </div>
                <DialogTitle className="mt-1 text-[#111827]">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-[#4B5563]">
                  {selectedProject.shortDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="max-h-[65vh] space-y-6 overflow-y-auto px-6 py-5">
                <div className="overflow-hidden rounded-xl border border-gray-100">
                  <MediaThumbnail
                    src={selectedProject.thumbnailUrl}
                    alt={selectedProject.title}
                    fallbackLabel={selectedProject.title}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-gray-200 bg-[#FAFAFA] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <MarkdownContent content={selectedProject.caseStudy} />
              </div>

              {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 bg-[#FAFAFA] px-6 py-4">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-5 text-sm font-medium text-[#111827] transition-colors hover:bg-gray-50"
                    >
                      <GitHubIcon className="size-4" />
                      Source Code
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#059669] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#047857]"
                    >
                      <ExternalLink className="size-4" />
                      Open Live Demo
                    </a>
                  )}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
