import { and, asc, desc, eq, sql, type SQL } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, projects, type Project } from "@/db";

export interface ProjectFilters {
  category?: string;
  featured?: boolean;
}

export async function getProjectsFromDb(filters: ProjectFilters = {}): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const conditions: SQL[] = [];

  if (filters.category && filters.category.toLowerCase() !== "all") {
    conditions.push(sql`lower(${projects.category}) = ${filters.category.toLowerCase()}`);
  }

  if (typeof filters.featured === "boolean") {
    conditions.push(eq(projects.featured, filters.featured));
  }

  const baseQuery = db.select().from(projects);
  const filteredQuery = conditions.length > 0 ? baseQuery.where(and(...conditions)) : baseQuery;

  return filteredQuery.orderBy(asc(projects.displayOrder), desc(projects.createdAt));
}
