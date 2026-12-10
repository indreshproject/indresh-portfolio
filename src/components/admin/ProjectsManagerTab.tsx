"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  FolderKanban,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  createProject,
  deleteProject,
  updateProject,
} from "@/app/actions/portfolio";
import type { Project } from "@/db/schema";
import { GitHubIcon } from "@/components/portfolio/SocialIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

const CATEGORY_PRESETS = ["Frontend", "Full Stack", "AI"] as const;

interface ProjectsManagerTabProps {
  projects: Project[];
}

interface ProjectFormValues {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  caseStudy: string;
  techStack: string;
  thumbnailUrl: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  displayOrder: string;
}

function toInitialFormValues(project: Project | null): ProjectFormValues {
  if (!project) {
    return {
      title: "",
      slug: "",
      category: "Full Stack",
      shortDescription: "",
      caseStudy: "",
      techStack: "",
      thumbnailUrl: "",
      liveUrl: "",
      githubUrl: "",
      featured: true,
      displayOrder: "0",
    };
  }

  return {
    title: project.title,
    slug: project.slug,
    category: project.category,
    shortDescription: project.shortDescription,
    caseStudy: project.caseStudy,
    techStack: project.techStack.join(", "),
    thumbnailUrl: project.thumbnailUrl,
    liveUrl: project.liveUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    featured: project.featured,
    displayOrder: String(project.displayOrder),
  };
}

function parseCommaList(raw: string): string[] {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ProjectsManagerTab({ projects }: ProjectsManagerTabProps) {
  const router = useRouter();
  const [isSaving, startSaveTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formValues, setFormValues] = useState<ProjectFormValues>(() =>
    toInitialFormValues(null)
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [togglingIds, setTogglingIds] = useState<Set<number>>(new Set());
  const [featuredOverrides, setFeaturedOverrides] = useState<
    Record<number, boolean>
  >({});

  function openCreateModal() {
    setEditingProject(null);
    setFormValues(toInitialFormValues(null));
    setFormError(null);
    setFieldErrors({});
    setFormModalOpen(true);
  }

  function openEditModal(project: Project) {
    setEditingProject(project);
    setFormValues(toInitialFormValues(project));
    setFormError(null);
    setFieldErrors({});
    setFormModalOpen(true);
  }

  function updateField<K extends keyof ProjectFormValues>(
    key: K,
    value: ProjectFormValues[K]
  ) {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSaveProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const payload = {
      title: formValues.title,
      slug: formValues.slug.trim() || undefined,
      category: formValues.category,
      shortDescription: formValues.shortDescription,
      caseStudy: formValues.caseStudy,
      techStack: parseCommaList(formValues.techStack),
      thumbnailUrl: formValues.thumbnailUrl,
      liveUrl: formValues.liveUrl.trim() || null,
      githubUrl: formValues.githubUrl.trim() || null,
      featured: formValues.featured,
      displayOrder: Number(formValues.displayOrder) || 0,
    };

    startSaveTransition(async () => {
      const result = editingProject
        ? await updateProject(editingProject.id, payload)
        : await createProject(payload);

      if (!result.ok) {
        setFormError(result.error);
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        toast.error(result.error);
        return;
      }

      toast.success(
        editingProject
          ? `Updated "${result.data.title}"`
          : `Created "${result.data.title}"`
      );
      setFormModalOpen(false);
      setEditingProject(null);
      router.refresh();
    });
  }

  async function handleToggleFeatured(project: Project, nextFeatured: boolean) {
    setTogglingIds((prev) => new Set(prev).add(project.id));
    setFeaturedOverrides((prev) => ({ ...prev, [project.id]: nextFeatured }));

    const result = await updateProject(project.id, { featured: nextFeatured });

    setTogglingIds((prev) => {
      const next = new Set(prev);
      next.delete(project.id);
      return next;
    });

    if (!result.ok) {
      setFeaturedOverrides((prev) => {
        const next = { ...prev };
        delete next[project.id];
        return next;
      });
      toast.error(result.error);
      return;
    }

    setFeaturedOverrides((prev) => {
      const next = { ...prev };
      delete next[project.id];
      return next;
    });
    toast.success(
      nextFeatured
        ? `"${project.title}" marked as featured`
        : `"${project.title}" removed from featured`
    );
    router.refresh();
  }

  function handleConfirmDelete() {
    if (!projectToDelete) return;
    const target = projectToDelete;

    startDeleteTransition(async () => {
      const result = await deleteProject(target.id);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      toast.success(`Deleted "${target.title}"`);
      setProjectToDelete(null);
      router.refresh();
    });
  }

  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Projects ({projects.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            {featuredCount} featured on the homepage. Changes reflect immediately after save.
          </p>
        </div>

        <Button type="button" onClick={openCreateModal} className="h-9 gap-2 px-4">
          <Plus className="size-4" />
          Add New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <FolderKanban className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              No projects in Neon DB yet
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Add your first portfolio project to display it on the site.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={openCreateModal}
            className="mt-1 gap-1.5"
          >
            <Plus className="size-3.5" />
            Add New Project
          </Button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-2xs">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow className="hover:bg-transparent">
                <TableHead>Project</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="hidden md:table-cell">Tech Stack</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="hidden sm:table-cell">Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => {
                const isFeatured =
                  featuredOverrides[project.id] ?? project.featured;
                const isToggling = togglingIds.has(project.id);
                const visibleStack = project.techStack.slice(0, 3);
                const remainingStack =
                  project.techStack.length - visibleStack.length;

                return (
                  <TableRow key={project.id}>
                    <TableCell className="max-w-[280px]">
                      <div className="flex items-start gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-medium text-foreground">
                              {project.title}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            /{project.slug}
                          </p>
                          {(project.liveUrl || project.githubUrl) && (
                            <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 hover:text-foreground"
                                >
                                  <ExternalLink className="size-3" />
                                  Live
                                </a>
                              )}
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 hover:text-foreground"
                                >
                                  <GitHubIcon className="size-3" />
                                  Code
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline" className="whitespace-nowrap">
                        {project.category}
                      </Badge>
                    </TableCell>

                    <TableCell className="hidden max-w-[240px] md:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {visibleStack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="muted"
                            className="px-1.5 py-0 text-[11px] font-normal"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {remainingStack > 0 && (
                          <Badge
                            variant="muted"
                            className="px-1.5 py-0 text-[11px] font-normal"
                          >
                            +{remainingStack}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={isFeatured}
                          disabled={isToggling}
                          aria-label={`Toggle featured status for ${project.title}`}
                          onCheckedChange={(checked) =>
                            handleToggleFeatured(project, checked)
                          }
                        />
                        <span className="hidden text-xs text-muted-foreground lg:inline">
                          {isFeatured ? "Yes" : "No"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                      {project.displayOrder}
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => openEditModal(project)}
                          aria-label={`Edit ${project.title}`}
                          className="h-8 gap-1.5 px-2.5 text-xs"
                        >
                          <Pencil className="size-3.5" />
                          <span className="hidden sm:inline">Edit</span>
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => setProjectToDelete(project)}
                          aria-label={`Delete ${project.title}`}
                          className="h-8 gap-1.5 px-2.5 text-xs"
                        >
                          <Trash2 className="size-3.5" />
                          <span className="hidden sm:inline">Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add / Edit Project Modal */}
      <Dialog
        open={formModalOpen}
        onOpenChange={(open) => {
          if (!isSaving) setFormModalOpen(open);
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingProject ? "Edit Project" : "Add New Project"}
            </DialogTitle>
            <DialogDescription>
              {editingProject
                ? "Update project metadata, case study markdown, or links."
                : "Create a new portfolio project stored in Neon PostgreSQL."}
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={handleSaveProject}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            <div className="space-y-4 overflow-y-auto px-6 py-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="project-title">Title</Label>
                  <Input
                    id="project-title"
                    value={formValues.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    required
                    placeholder="CommercePulse — Dashboard"
                    disabled={isSaving}
                    aria-invalid={Boolean(fieldErrors.title)}
                  />
                  {fieldErrors.title?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.title[0]}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="project-slug">
                    Slug <span className="text-xs font-normal text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="project-slug"
                    value={formValues.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    placeholder="auto-generated-from-title"
                    disabled={isSaving}
                    aria-invalid={Boolean(fieldErrors.slug)}
                  />
                  {fieldErrors.slug?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.slug[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="project-category">Category</Label>
                  <Input
                    id="project-category"
                    value={formValues.category}
                    onChange={(e) => updateField("category", e.target.value)}
                    required
                    placeholder="Full Stack"
                    disabled={isSaving}
                    aria-invalid={Boolean(fieldErrors.category)}
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {CATEGORY_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => updateField("category", preset)}
                        className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  {fieldErrors.category?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.category[0]}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="project-order">Display Order</Label>
                  <Input
                    id="project-order"
                    type="number"
                    min={0}
                    value={formValues.displayOrder}
                    onChange={(e) => updateField("displayOrder", e.target.value)}
                    disabled={isSaving}
                    aria-invalid={Boolean(fieldErrors.displayOrder)}
                  />
                  {fieldErrors.displayOrder?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.displayOrder[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="project-short-description">
                  Short Description
                </Label>
                <Textarea
                  id="project-short-description"
                  rows={2}
                  value={formValues.shortDescription}
                  onChange={(e) =>
                    updateField("shortDescription", e.target.value)
                  }
                  required
                  placeholder="Concise 1-2 sentence summary shown on project cards..."
                  disabled={isSaving}
                  className="min-h-20"
                  aria-invalid={Boolean(fieldErrors.shortDescription)}
                />
                {fieldErrors.shortDescription?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.shortDescription[0]}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="project-tech-stack">
                  Tech Stack{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (comma-separated)
                  </span>
                </Label>
                <Input
                  id="project-tech-stack"
                  value={formValues.techStack}
                  onChange={(e) => updateField("techStack", e.target.value)}
                  required
                  placeholder="Next.js, TypeScript, Drizzle ORM, Neon PostgreSQL, Tailwind CSS"
                  disabled={isSaving}
                  aria-invalid={Boolean(fieldErrors.techStack)}
                />
                {fieldErrors.techStack?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.techStack[0]}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="project-thumbnail">Thumbnail URL</Label>
                <Input
                  id="project-thumbnail"
                  value={formValues.thumbnailUrl}
                  onChange={(e) => updateField("thumbnailUrl", e.target.value)}
                  required
                  placeholder="https://images.unsplash.com/... or /images/project.png"
                  disabled={isSaving}
                  aria-invalid={Boolean(fieldErrors.thumbnailUrl)}
                />
                {fieldErrors.thumbnailUrl?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.thumbnailUrl[0]}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="project-live-url">
                    Live URL{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="project-live-url"
                    type="url"
                    value={formValues.liveUrl}
                    onChange={(e) => updateField("liveUrl", e.target.value)}
                    placeholder="https://demo.example.com"
                    disabled={isSaving}
                    aria-invalid={Boolean(fieldErrors.liveUrl)}
                  />
                  {fieldErrors.liveUrl?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.liveUrl[0]}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="project-github-url">
                    GitHub URL{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="project-github-url"
                    type="url"
                    value={formValues.githubUrl}
                    onChange={(e) => updateField("githubUrl", e.target.value)}
                    placeholder="https://github.com/username/repo"
                    disabled={isSaving}
                    aria-invalid={Boolean(fieldErrors.githubUrl)}
                  />
                  {fieldErrors.githubUrl?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.githubUrl[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="project-case-study">Case Study Markdown</Label>
                <Textarea
                  id="project-case-study"
                  rows={7}
                  value={formValues.caseStudy}
                  onChange={(e) => updateField("caseStudy", e.target.value)}
                  required
                  placeholder={`## Overview\nDescribe the problem and solution...\n\n## Key Decisions\n- Built with...`}
                  disabled={isSaving}
                  className="font-mono text-xs leading-relaxed"
                  aria-invalid={Boolean(fieldErrors.caseStudy)}
                />
                {fieldErrors.caseStudy?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.caseStudy[0]}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border/80 bg-muted/30 px-4 py-3">
                <div>
                  <Label
                    htmlFor="project-featured"
                    className="text-sm font-medium"
                  >
                    Featured on Homepage
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Show this project in the selected projects grid on the home page.
                  </p>
                </div>
                <Switch
                  id="project-featured"
                  checked={formValues.featured}
                  onCheckedChange={(checked) => updateField("featured", checked)}
                  disabled={isSaving}
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                >
                  {formError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-border bg-muted/20 px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormModalOpen(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving} className="gap-2 px-4">
                {isSaving ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Saving...
                  </>
                ) : editingProject ? (
                  "Save Changes"
                ) : (
                  "Create Project"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={projectToDelete !== null}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setProjectToDelete(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Project</DialogTitle>
            <DialogDescription>
              This action permanently removes{" "}
              <span className="font-medium text-foreground">
                {projectToDelete?.title}
              </span>{" "}
              from Neon PostgreSQL.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-end gap-2.5 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setProjectToDelete(null)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="gap-2"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete Project"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
