"use server";

import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { blogs, db, messages, projects, type Blog, type Project } from "@/db";
import {
  ADMIN_COOKIE_NAME,
  isAdminAuthenticated,
  verifyAdminSecret,
} from "@/lib/admin-auth";
import { slugify } from "@/lib/utils";

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export interface CreateProjectInput {
  title: string;
  slug?: string;
  category: string;
  shortDescription: string;
  caseStudy: string;
  techStack: string[];
  thumbnailUrl: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured?: boolean;
  displayOrder?: number;
}

export type UpdateProjectInput = Partial<CreateProjectInput>;

export interface CreateBlogInput {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  readTime?: string;
  publishedAt?: string | Date;
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or less."),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message must be 5000 characters or less."),
});

const imagePathOrUrlSchema = z
  .string()
  .trim()
  .min(1, "Image URL or path is required.")
  .refine(
    (value) => value.startsWith("/") || z.httpUrl().safeParse(value).success,
    "Must be a valid http(s) URL or root-relative path starting with '/'."
  );

const optionalHttpUrlSchema = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((value) => {
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (value) => value === null || z.httpUrl().safeParse(value).success,
    "Must be a valid http(s) URL."
  );

const positiveIdSchema = z.coerce
  .number()
  .int("ID must be an integer.")
  .positive("ID must be a positive integer.");

const slugFieldSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(SLUG_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens.");

const createProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(160, "Title must be 160 characters or less."),
  slug: slugFieldSchema.optional(),
  category: z
    .string()
    .trim()
    .min(1, "Category is required.")
    .max(60, "Category must be 60 characters or less."),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters.")
    .max(500, "Short description must be 500 characters or less."),
  caseStudy: z
    .string()
    .trim()
    .min(20, "Case study must be at least 20 characters."),
  techStack: z
    .array(z.string().trim().min(1))
    .min(1, "At least one technology is required."),
  thumbnailUrl: imagePathOrUrlSchema,
  liveUrl: optionalHttpUrlSchema,
  githubUrl: optionalHttpUrlSchema,
  featured: z.boolean().default(true),
  displayOrder: z.coerce
    .number()
    .int("Display order must be an integer.")
    .min(0, "Display order cannot be negative.")
    .default(0),
});

const updateProjectSchema = createProjectSchema
  .partial()
  .refine(
    (data) => Object.values(data).some((value) => value !== undefined),
    "At least one field must be provided to update."
  );

const createBlogSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(200, "Title must be 200 characters or less."),
  slug: slugFieldSchema.optional(),
  excerpt: z
    .string()
    .trim()
    .min(10, "Excerpt must be at least 10 characters.")
    .max(600, "Excerpt must be 600 characters or less."),
  content: z
    .string()
    .trim()
    .min(20, "Content must be at least 20 characters."),
  coverImage: imagePathOrUrlSchema,
  tags: z.array(z.string().trim().min(1)).default([]),
  readTime: z.string().trim().max(40).optional(),
  publishedAt: z.coerce.date().optional(),
});

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function formatFieldErrors(error: z.ZodError): Record<string, string[]> {
  const { fieldErrors } = z.flattenError(error);
  const normalized: Record<string, string[]> = {};
  for (const [key, messagesList] of Object.entries(fieldErrors)) {
    if (Array.isArray(messagesList) && messagesList.length > 0) {
      normalized[key] = messagesList;
    }
  }
  return normalized;
}

function getFormString(formData: FormData, key: string): string | undefined {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
}

function parseFormStringArray(formData: FormData, key: string): string[] | undefined {
  const allValues = formData.getAll(key).filter((v): v is string => typeof v === "string");
  if (allValues.length === 0) return undefined;

  if (allValues.length === 1) {
    const single = allValues[0].trim();
    if (!single) return [];
    if (single.startsWith("[")) {
      try {
        const parsed: unknown = JSON.parse(single);
        if (Array.isArray(parsed)) {
          return parsed
            .filter((item): item is string => typeof item === "string")
            .map((item) => item.trim())
            .filter(Boolean);
        }
      } catch {
        // Fall back to comma-separated parsing
      }
    }
    return single
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return allValues.map((item) => item.trim()).filter(Boolean);
}

function parseFormBoolean(formData: FormData, key: string): boolean | undefined {
  const raw = formData.get(key);
  if (typeof raw !== "string") return undefined;
  const normalized = raw.trim().toLowerCase();
  if (normalized === "true" || normalized === "on" || normalized === "1") return true;
  if (normalized === "false" || normalized === "off" || normalized === "0") return false;
  return undefined;
}

function parseProjectFormData(formData: FormData, isPartial: boolean): Record<string, unknown> {
  const rawSlug = getFormString(formData, "slug")?.trim();
  const payload: Record<string, unknown> = {
    title: getFormString(formData, "title"),
    slug: rawSlug ? rawSlug : undefined,
    category: getFormString(formData, "category"),
    shortDescription: getFormString(formData, "shortDescription"),
    caseStudy: getFormString(formData, "caseStudy"),
    techStack: parseFormStringArray(formData, "techStack"),
    thumbnailUrl: getFormString(formData, "thumbnailUrl"),
    liveUrl: formData.has("liveUrl") ? getFormString(formData, "liveUrl") : undefined,
    githubUrl: formData.has("githubUrl") ? getFormString(formData, "githubUrl") : undefined,
    featured: parseFormBoolean(formData, "featured"),
    displayOrder: formData.has("displayOrder")
      ? getFormString(formData, "displayOrder")
      : undefined,
  };

  if (!isPartial) {
    if (payload.techStack === undefined) payload.techStack = [];
    if (payload.featured === undefined) payload.featured = false;
  }

  return payload;
}

function parseBlogFormData(formData: FormData): Record<string, unknown> {
  const rawSlug = getFormString(formData, "slug")?.trim();
  const rawReadTime = getFormString(formData, "readTime")?.trim();
  const rawPublishedAt = getFormString(formData, "publishedAt")?.trim();

  return {
    title: getFormString(formData, "title"),
    slug: rawSlug ? rawSlug : undefined,
    excerpt: getFormString(formData, "excerpt"),
    content: getFormString(formData, "content"),
    coverImage: getFormString(formData, "coverImage"),
    tags: parseFormStringArray(formData, "tags") ?? [],
    readTime: rawReadTime ? rawReadTime : undefined,
    publishedAt: rawPublishedAt ? rawPublishedAt : undefined,
  };
}

function getPostgresErrorCode(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

function revalidateProjectsCache() {
  updateTag("projects");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin");
}

function revalidateBlogsCache() {
  updateTag("blogs");
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/admin");
}

async function unauthorizedResult<T>(): Promise<ActionResult<T> | null> {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return {
      ok: false,
      error: "Unauthorized. Valid admin authentication is required.",
    };
  }
  return null;
}

export async function adminLogin(formData: FormData): Promise<ActionResult<{ authenticated: true }>> {
  if (!process.env.ADMIN_PASSWORD) {
    return {
      ok: false,
      error: "Admin authentication is not configured on the server.",
    };
  }

  const password = getFormString(formData, "password");
  if (!verifyAdminSecret(password)) {
    return {
      ok: false,
      error: "Invalid admin password.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, password as string, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  revalidatePath("/admin");
  return { ok: true, data: { authenticated: true } };
}

export async function adminLogout(): Promise<ActionResult<{ authenticated: false }>> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  revalidatePath("/admin");
  return { ok: true, data: { authenticated: false } };
}

export async function submitContactMessage(
  formData: FormData
): Promise<ActionResult<{ id: number; createdAt: Date }>> {
  const parsed = contactMessageSchema.safeParse({
    name: getFormString(formData, "name") ?? "",
    email: getFormString(formData, "email") ?? "",
    message: getFormString(formData, "message") ?? "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fix the validation errors in the contact form.",
      fieldErrors: formatFieldErrors(parsed.error),
    };
  }

  try {
    const [inserted] = await db
      .insert(messages)
      .values(parsed.data)
      .returning({ id: messages.id, createdAt: messages.createdAt });

    revalidatePath("/admin");
    return { ok: true, data: inserted };
  } catch (error) {
    console.error("Error submitting contact message:", error);
    return {
      ok: false,
      error: "Failed to send your message. Please try again later.",
    };
  }
}

export async function createProject(
  input: FormData | CreateProjectInput
): Promise<ActionResult<Project>> {
  const authError = await unauthorizedResult<Project>();
  if (authError) return authError;

  const rawPayload =
    input instanceof FormData
      ? parseProjectFormData(input, false)
      : {
          ...input,
          slug: input.slug?.trim() ? input.slug.trim() : undefined,
        };

  const parsed = createProjectSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Invalid project data.",
      fieldErrors: formatFieldErrors(parsed.error),
    };
  }

  const generatedSlug = parsed.data.slug ?? slugify(parsed.data.title);
  if (!generatedSlug || !SLUG_REGEX.test(generatedSlug)) {
    return {
      ok: false,
      error: "Could not derive a valid slug from the project title.",
      fieldErrors: { slug: ["Please provide a valid URL slug."] },
    };
  }

  try {
    const [created] = await db
      .insert(projects)
      .values({
        ...parsed.data,
        slug: generatedSlug,
      })
      .returning();

    revalidateProjectsCache();
    return { ok: true, data: created };
  } catch (error) {
    if (getPostgresErrorCode(error) === "23505") {
      return {
        ok: false,
        error: "A project with this slug already exists.",
        fieldErrors: { slug: ["This slug is already in use."] },
      };
    }
    console.error("Error creating project:", error);
    return { ok: false, error: "Failed to create project." };
  }
}

export async function updateProject(
  idOrFormData: number | FormData,
  input?: FormData | UpdateProjectInput
): Promise<ActionResult<Project>> {
  const authError = await unauthorizedResult<Project>();
  if (authError) return authError;

  const rawId =
    idOrFormData instanceof FormData ? getFormString(idOrFormData, "id") : idOrFormData;
  const parsedId = positiveIdSchema.safeParse(rawId);
  if (!parsedId.success) {
    return {
      ok: false,
      error: "Invalid project ID.",
      fieldErrors: { id: ["Project ID must be a positive integer."] },
    };
  }

  const sourceInput = idOrFormData instanceof FormData ? idOrFormData : input;
  if (!sourceInput) {
    return { ok: false, error: "Update payload is required." };
  }

  const rawPayload =
    sourceInput instanceof FormData
      ? parseProjectFormData(sourceInput, true)
      : {
          ...sourceInput,
          slug:
            sourceInput.slug !== undefined
              ? sourceInput.slug.trim() || undefined
              : undefined,
        };

  const parsed = updateProjectSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Invalid project update data.",
      fieldErrors: formatFieldErrors(parsed.error),
    };
  }

  const updateValues = Object.fromEntries(
    Object.entries(parsed.data).filter(([, value]) => value !== undefined)
  );

  try {
    const [updated] = await db
      .update(projects)
      .set(updateValues)
      .where(eq(projects.id, parsedId.data))
      .returning();

    if (!updated) {
      return { ok: false, error: "Project not found." };
    }

    revalidateProjectsCache();
    return { ok: true, data: updated };
  } catch (error) {
    if (getPostgresErrorCode(error) === "23505") {
      return {
        ok: false,
        error: "A project with this slug already exists.",
        fieldErrors: { slug: ["This slug is already in use."] },
      };
    }
    console.error("Error updating project:", error);
    return { ok: false, error: "Failed to update project." };
  }
}

export async function deleteProject(
  idOrFormData: number | FormData
): Promise<ActionResult<{ id: number }>> {
  const authError = await unauthorizedResult<{ id: number }>();
  if (authError) return authError;

  const rawId =
    idOrFormData instanceof FormData ? getFormString(idOrFormData, "id") : idOrFormData;
  const parsedId = positiveIdSchema.safeParse(rawId);
  if (!parsedId.success) {
    return {
      ok: false,
      error: "Invalid project ID.",
      fieldErrors: { id: ["Project ID must be a positive integer."] },
    };
  }

  try {
    const [deleted] = await db
      .delete(projects)
      .where(eq(projects.id, parsedId.data))
      .returning({ id: projects.id });

    if (!deleted) {
      return { ok: false, error: "Project not found." };
    }

    revalidateProjectsCache();
    return { ok: true, data: deleted };
  } catch (error) {
    console.error("Error deleting project:", error);
    return { ok: false, error: "Failed to delete project." };
  }
}

export async function createBlog(
  input: FormData | CreateBlogInput
): Promise<ActionResult<Blog>> {
  const authError = await unauthorizedResult<Blog>();
  if (authError) return authError;

  const rawPayload =
    input instanceof FormData
      ? parseBlogFormData(input)
      : {
          ...input,
          slug: input.slug?.trim() ? input.slug.trim() : undefined,
          readTime: input.readTime?.trim() ? input.readTime.trim() : undefined,
        };

  const parsed = createBlogSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Invalid blog post data.",
      fieldErrors: formatFieldErrors(parsed.error),
    };
  }

  const generatedSlug = parsed.data.slug ?? slugify(parsed.data.title);
  if (!generatedSlug || !SLUG_REGEX.test(generatedSlug)) {
    return {
      ok: false,
      error: "Could not derive a valid slug from the blog title.",
      fieldErrors: { slug: ["Please provide a valid URL slug."] },
    };
  }

  const readTime = parsed.data.readTime || estimateReadTime(parsed.data.content);

  try {
    const [created] = await db
      .insert(blogs)
      .values({
        title: parsed.data.title,
        slug: generatedSlug,
        excerpt: parsed.data.excerpt,
        content: parsed.data.content,
        coverImage: parsed.data.coverImage,
        tags: parsed.data.tags,
        readTime,
        ...(parsed.data.publishedAt ? { publishedAt: parsed.data.publishedAt } : {}),
      })
      .returning();

    revalidateBlogsCache();
    return { ok: true, data: created };
  } catch (error) {
    if (getPostgresErrorCode(error) === "23505") {
      return {
        ok: false,
        error: "A blog post with this slug already exists.",
        fieldErrors: { slug: ["This slug is already in use."] },
      };
    }
    console.error("Error creating blog post:", error);
    return { ok: false, error: "Failed to create blog post." };
  }
}

export async function deleteBlog(
  idOrFormData: number | FormData
): Promise<ActionResult<{ id: number }>> {
  const authError = await unauthorizedResult<{ id: number }>();
  if (authError) return authError;

  const rawId =
    idOrFormData instanceof FormData ? getFormString(idOrFormData, "id") : idOrFormData;
  const parsedId = positiveIdSchema.safeParse(rawId);
  if (!parsedId.success) {
    return {
      ok: false,
      error: "Invalid blog post ID.",
      fieldErrors: { id: ["Blog post ID must be a positive integer."] },
    };
  }

  try {
    const [deleted] = await db
      .delete(blogs)
      .where(eq(blogs.id, parsedId.data))
      .returning({ id: blogs.id });

    if (!deleted) {
      return { ok: false, error: "Blog post not found." };
    }

    revalidateBlogsCache();
    return { ok: true, data: deleted };
  } catch (error) {
    console.error("Error deleting blog post:", error);
    return { ok: false, error: "Failed to delete blog post." };
  }
}
