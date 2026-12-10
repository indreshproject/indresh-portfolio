"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/portfolio/SocialIcons";
import type { Project } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

export function ProjectsSection({
  projects,
  maxItems,
  showViewAll = true,
  title = "Selected Projects",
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
    <section id="projects" className="border-b border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border/80 bg-muted/50 p-1"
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
                    "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all",
                    isActive
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-sm font-medium text-foreground">
              No projects found in &ldquo;{activeCategory}&rdquo;.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try selecting another category or view the full archive.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const visibleStack = project.techStack.slice(0, 4);
              const extraStackCount = project.techStack.length - visibleStack.length;

              return (
                <Card
                  key={project.id}
                  className="group flex flex-col overflow-hidden border-border/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-md"
                >
                  <div className="border-b border-border/60">
                    <MediaThumbnail
                      src={project.thumbnailUrl}
                      alt={project.title}
                      fallbackLabel={project.title}
                    />
                  </div>

                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[11px] font-medium">
                        {project.category}
                      </Badge>
                    </div>
                    <CardTitle className="mt-2 line-clamp-1 text-lg">
                      {project.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between gap-4 pb-5">
                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="muted"
                          className="rounded-md px-2 py-0.5 text-[11px] font-normal"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {extraStackCount > 0 && (
                        <Badge
                          variant="muted"
                          className="rounded-md px-2 py-0.5 text-[11px] font-normal"
                        >
                          +{extraStackCount}
                        </Badge>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="flex items-center justify-between gap-2 border-t border-border/60 bg-muted/20 px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <ExternalLink className="size-3.5" />
                          Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <GitHubIcon className="size-3.5" />
                          GitHub
                        </a>
                      )}
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="h-8 gap-1.5 text-xs"
                    >
                      <BookOpen className="size-3.5" />
                      Case Study
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}

        {showViewAll && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/projects"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              View All Projects
              <ArrowRight className="size-4" />
            </Link>
          </div>
        )}
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-w-3xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{selectedProject.category}</Badge>
                </div>
                <DialogTitle className="mt-1">{selectedProject.title}</DialogTitle>
                <DialogDescription>
                  {selectedProject.shortDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="overflow-y-auto px-6 py-5 space-y-6">
                <div className="overflow-hidden rounded-xl border border-border">
                  <MediaThumbnail
                    src={selectedProject.thumbnailUrl}
                    alt={selectedProject.title}
                    fallbackLabel={selectedProject.title}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <MarkdownContent content={selectedProject.caseStudy} />
              </div>

              {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border bg-muted/20 px-6 py-4">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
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
                      className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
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
