import { desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, blogs, type Blog } from "@/db";
import { slugify } from "@/lib/utils";

export interface NormalizedBlog {
  id: string | number;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  readTime: string;
  url: string;
  publishedAt: string;
}

type RawRecord = Record<string, unknown>;

function isRecord(value: unknown): value is RawRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(record: RawRecord, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim().length > 0) {
      return value.trim();
    }
  }
  return "";
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeTags(record: RawRecord): string[] {
  const candidates = [record.tags, record.tag_list, record.categories, record.topics];
  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      const normalized = candidate
        .map((item) => {
          if (typeof item === "string") return item.trim();
          if (isRecord(item)) {
            return readString(item, ["name", "title", "slug", "label", "tag"]);
          }
          return "";
        })
        .filter((tag) => tag.length > 0);
      if (normalized.length > 0) return normalized;
    }
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);
    }
  }
  return [];
}

function normalizeReadTime(record: RawRecord, fallbackText: string): string {
  const explicit = readString(record, ["readTime", "read_time", "readingTime"]);
  if (explicit) return explicit;

  const numericMinutes =
    record.reading_time_minutes ?? record.readTimeInMinutes ?? record.read_time_minutes;
  if (typeof numericMinutes === "number" && Number.isFinite(numericMinutes) && numericMinutes > 0) {
    return `${Math.max(1, Math.round(numericMinutes))} min read`;
  }

  const words = fallbackText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function normalizePublishedAt(record: RawRecord): string {
  const rawDate = record.publishedAt ?? record.published_at ?? record.published_timestamp ?? record.pubDate ?? record.created_at ?? record.createdAt ?? record.date;
  if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
    return rawDate.toISOString();
  }
  if (typeof rawDate === "string" || typeof rawDate === "number") {
    const parsed = new Date(rawDate);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  return new Date(0).toISOString();
}

function extractBlogArray(payload: unknown): RawRecord[] | null {
  if (Array.isArray(payload)) {
    return payload.filter(isRecord);
  }
  if (!isRecord(payload)) {
    return null;
  }

  const topKeys = ["blogs", "posts", "articles", "items", "results", "data"];
  for (const key of topKeys) {
    const candidate = payload[key];
    if (Array.isArray(candidate)) {
      return candidate.filter(isRecord);
    }
    if (isRecord(candidate)) {
      for (const nestedKey of ["blogs", "posts", "articles", "items", "results"]) {
        const nested = candidate[nestedKey];
        if (Array.isArray(nested)) {
          return nested.filter(isRecord);
        }
      }
    }
  }

  return null;
}

export function normalizeExternalBlogs(payload: unknown): NormalizedBlog[] {
  const items = extractBlogArray(payload);
  if (items === null) {
    throw new Error("External blog API returned an unexpected payload structure.");
  }

  return items
    .map((item, index): NormalizedBlog => {
      const title = readString(item, ["title", "name", "headline"]) || "Untitled Post";
      const slug = readString(item, ["slug"]) || slugify(title) || `post-${index + 1}`;
      const rawId = item.id ?? item._id ?? item.guid ?? slug;
      const id =
        typeof rawId === "number" || typeof rawId === "string" ? rawId : `post-${index + 1}`;

      const rawExcerpt =
        readString(item, ["excerpt", "description", "summary", "brief", "subtitle"]) ||
        readString(item, ["content", "body_markdown", "body_html", "body"]);
      const cleanExcerpt = stripHtml(rawExcerpt);
      const excerpt =
        cleanExcerpt.length > 240 ? `${cleanExcerpt.slice(0, 237).trimEnd()}...` : cleanExcerpt;

      const coverImage = readString(item, [
        "coverImage",
        "cover_image",
        "social_image",
        "featuredImage",
        "featured_image",
        "thumbnail",
        "thumbnailUrl",
        "image",
      ]);

      const url =
        readString(item, ["url", "canonical_url", "link", "permalink"]) || `/blog/${slug}`;
      const bodyText = readString(item, ["content", "body_markdown", "body"]) || excerpt;

      return {
        id,
        title,
        slug,
        excerpt,
        coverImage,
        tags: normalizeTags(item),
        readTime: normalizeReadTime(item, bodyText),
        url,
        publishedAt: normalizePublishedAt(item),
      };
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export async function getPublishedBlogsFromDb(): Promise<NormalizedBlog[]> {
  "use cache";
  cacheLife({ revalidate: 3600 });
  cacheTag("blogs");

  const rows = await db.select().from(blogs).orderBy(desc(blogs.publishedAt));

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    coverImage: row.coverImage,
    tags: row.tags,
    readTime: row.readTime,
    url: `/blog/${row.slug}`,
    publishedAt: row.publishedAt.toISOString(),
  }));
}

export async function getBlogBySlugFromDb(slug: string): Promise<Blog | null> {
  "use cache";
  cacheLife({ revalidate: 3600 });
  cacheTag("blogs");

  const [post] = await db
    .select()
    .from(blogs)
    .where(eq(blogs.slug, slug))
    .limit(1);

  return post ?? null;
}
