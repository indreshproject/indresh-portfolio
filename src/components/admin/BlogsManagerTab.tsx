"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  FileText,
  Info,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { createBlog, deleteBlog } from "@/app/actions/portfolio";
import type { Blog } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

interface BlogsManagerTabProps {
  blogs: Blog[];
  externalBlogApiUrl: string | null;
}

interface BlogFormValues {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string;
  readTime: string;
}

const INITIAL_BLOG_FORM: BlogFormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  tags: "",
  readTime: "",
};

function parseCommaList(raw: string): string[] {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatDate(date: Date | string): string {
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function BlogsManagerTab({
  blogs,
  externalBlogApiUrl,
}: BlogsManagerTabProps) {
  const router = useRouter();
  const [isCreating, startCreateTransition] = useTransition();
  const [isDeleting, startDeleteTransition] = useTransition();

  const [formValues, setFormValues] = useState<BlogFormValues>(INITIAL_BLOG_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [blogToDelete, setBlogToDelete] = useState<Blog | null>(null);

  function updateField<K extends keyof BlogFormValues>(
    key: K,
    value: BlogFormValues[K]
  ) {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleCreateBlog(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    startCreateTransition(async () => {
      const result = await createBlog({
        title: formValues.title,
        slug: formValues.slug.trim() || undefined,
        excerpt: formValues.excerpt,
        content: formValues.content,
        coverImage: formValues.coverImage,
        tags: parseCommaList(formValues.tags),
        readTime: formValues.readTime.trim() || undefined,
      });

      if (!result.ok) {
        setFormError(result.error);
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        toast.error(result.error);
        return;
      }

      toast.success(`Published "${result.data.title}"`);
      setFormValues(INITIAL_BLOG_FORM);
      router.refresh();
    });
  }

  function handleConfirmDelete() {
    if (!blogToDelete) return;
    const target = blogToDelete;

    startDeleteTransition(async () => {
      const result = await deleteBlog(target.id);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      toast.success(`Deleted "${target.title}"`);
      setBlogToDelete(null);
      router.refresh();
    });
  }

  return (
    <div className="space-y-8">
      {externalBlogApiUrl && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-900 dark:text-blue-200"
        >
          <Info className="mt-0.5 size-4 shrink-0" />
          <div className="space-y-1">
            <p className="font-medium">External Blog API is currently active</p>
            <p className="text-xs opacity-90">
              <code className="rounded bg-blue-500/15 px-1.5 py-0.5 font-mono">
                NEXT_PUBLIC_BLOG_API_URL
              </code>{" "}
              is set to{" "}
              <code className="rounded bg-blue-500/15 px-1.5 py-0.5 font-mono break-all">
                {externalBlogApiUrl}
              </code>
              . Public blog listings fetch from that API; internal Neon DB posts
              below are served when that environment variable is unset.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Create Internal Blog Post Form */}
        <Card className="border-border/80 shadow-2xs lg:col-span-5">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Publish Internal Blog Post
            </CardTitle>
            <CardDescription>
              Add a new Markdown article directly to Neon PostgreSQL.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateBlog} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="blog-title">Title</Label>
                <Input
                  id="blog-title"
                  value={formValues.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  required
                  placeholder="Building Resilient UIs with React 19"
                  disabled={isCreating}
                  aria-invalid={Boolean(fieldErrors.title)}
                />
                {fieldErrors.title?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.title[0]}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="blog-slug">
                    Slug{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="blog-slug"
                    value={formValues.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    placeholder="auto-from-title"
                    disabled={isCreating}
                    aria-invalid={Boolean(fieldErrors.slug)}
                  />
                  {fieldErrors.slug?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.slug[0]}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="blog-read-time">
                    Read Time{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="blog-read-time"
                    value={formValues.readTime}
                    onChange={(e) => updateField("readTime", e.target.value)}
                    placeholder="Auto-estimated"
                    disabled={isCreating}
                    aria-invalid={Boolean(fieldErrors.readTime)}
                  />
                  {fieldErrors.readTime?.[0] && (
                    <p className="text-xs text-destructive">
                      {fieldErrors.readTime[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="blog-cover">Cover Image URL</Label>
                <Input
                  id="blog-cover"
                  value={formValues.coverImage}
                  onChange={(e) => updateField("coverImage", e.target.value)}
                  required
                  placeholder="https://images.unsplash.com/... or /images/cover.png"
                  disabled={isCreating}
                  aria-invalid={Boolean(fieldErrors.coverImage)}
                />
                {fieldErrors.coverImage?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.coverImage[0]}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="blog-tags">
                  Tags{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (comma-separated)
                  </span>
                </Label>
                <Input
                  id="blog-tags"
                  value={formValues.tags}
                  onChange={(e) => updateField("tags", e.target.value)}
                  placeholder="React, Next.js, Performance"
                  disabled={isCreating}
                  aria-invalid={Boolean(fieldErrors.tags)}
                />
                {fieldErrors.tags?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.tags[0]}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="blog-excerpt">Excerpt</Label>
                <Textarea
                  id="blog-excerpt"
                  rows={2}
                  value={formValues.excerpt}
                  onChange={(e) => updateField("excerpt", e.target.value)}
                  required
                  placeholder="Short summary shown on blog cards..."
                  disabled={isCreating}
                  className="min-h-20"
                  aria-invalid={Boolean(fieldErrors.excerpt)}
                />
                {fieldErrors.excerpt?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.excerpt[0]}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="blog-content">Content (Markdown)</Label>
                <Textarea
                  id="blog-content"
                  rows={7}
                  value={formValues.content}
                  onChange={(e) => updateField("content", e.target.value)}
                  required
                  placeholder={`## Introduction\nWrite your article in Markdown...`}
                  disabled={isCreating}
                  className="font-mono text-xs leading-relaxed"
                  aria-invalid={Boolean(fieldErrors.content)}
                />
                {fieldErrors.content?.[0] && (
                  <p className="text-xs text-destructive">
                    {fieldErrors.content[0]}
                  </p>
                )}
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                >
                  {formError}
                </p>
              )}

              <Button
                type="submit"
                disabled={isCreating}
                className="h-10 w-full gap-2"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Plus className="size-4" />
                    Publish Blog Post
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Internal Blog Posts List */}
        <div className="space-y-4 lg:col-span-7">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Internal Blog Posts ({blogs.length})
            </h2>
            <p className="text-sm text-muted-foreground">
              Articles stored in the Neon DB <code className="font-mono text-xs">blogs</code> table.
            </p>
          </div>

          {blogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <FileText className="size-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  No internal blog posts yet
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Use the form to publish your first article to Neon DB.
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-2xs">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Article</TableHead>
                    <TableHead className="hidden sm:table-cell">Tags</TableHead>
                    <TableHead className="hidden md:table-cell">Published</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blogs.map((blog) => {
                    const publishedIso =
                      blog.publishedAt instanceof Date
                        ? blog.publishedAt.toISOString()
                        : String(blog.publishedAt);

                    return (
                      <TableRow key={blog.id}>
                        <TableCell className="max-w-[280px]">
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                              {blog.title}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              /blog/{blog.slug} · {blog.readTime}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell className="hidden sm:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {blog.tags.slice(0, 2).map((tag) => (
                              <Badge
                                key={tag}
                                variant="muted"
                                className="px-1.5 py-0 text-[11px] font-normal"
                              >
                                {tag}
                              </Badge>
                            ))}
                            {blog.tags.length > 2 && (
                              <Badge
                                variant="muted"
                                className="px-1.5 py-0 text-[11px] font-normal"
                              >
                                +{blog.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>

                        <TableCell className="hidden text-xs text-muted-foreground md:table-cell">
                          <time dateTime={publishedIso} suppressHydrationWarning>
                            {formatDate(blog.publishedAt)}
                          </time>
                        </TableCell>

                        <TableCell className="text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <Link
                              href={`/blog/${blog.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${blog.title}`}
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                            >
                              <ExternalLink className="size-3.5" />
                              <span className="hidden sm:inline">View</span>
                            </Link>
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => setBlogToDelete(blog)}
                              aria-label={`Delete ${blog.title}`}
                              className="h-8 gap-1 px-2.5 text-xs"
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
        </div>
      </div>

      {/* Delete Blog Confirmation Dialog */}
      <Dialog
        open={blogToDelete !== null}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setBlogToDelete(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Blog Post</DialogTitle>
            <DialogDescription>
              This permanently removes{" "}
              <span className="font-medium text-foreground">
                {blogToDelete?.title}
              </span>{" "}
              from Neon PostgreSQL.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-end gap-2.5 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setBlogToDelete(null)}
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
                "Delete Post"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
