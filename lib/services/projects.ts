import { db } from "@/lib/db";
import { projects as projectsTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { defaultProjects } from "@/lib/db/seed";
import type { ProjectItem } from "@/types";

export class ProjectsService {
  static async getAll(): Promise<ProjectItem[]> {
    try {
      const rows = await db
        .select()
        .from(projectsTable)
        .orderBy(desc(projectsTable.createdAt));

      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          programId: r.programId,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          location: r.location,
          status: r.status,
          content: r.content,
          startDate: r.startDate,
          endDate: r.endDate,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        }));
      }
    } catch {
      // Fallback on initialization
    }

    return defaultProjects.map((p, idx) => ({
      id: idx + 1,
      title: p.title,
      slug: p.slug || `project-${idx + 1}`,
      summary: p.summary,
      location: p.location,
      status: p.status,
      content: p.content,
    }));
  }

  static async getBySlug(slug: string): Promise<ProjectItem | null> {
    try {
      const rows = await db
        .select()
        .from(projectsTable)
        .where(eq(projectsTable.slug, slug))
        .limit(1);

      if (rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          programId: r.programId,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          location: r.location,
          status: r.status,
          content: r.content,
          startDate: r.startDate,
          endDate: r.endDate,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        };
      }
    } catch {
      // Fallback
    }

    const matched = defaultProjects.find((p) => p.slug === slug);
    if (matched) {
      return {
        id: 1,
        title: matched.title,
        slug: matched.slug,
        summary: matched.summary,
        location: matched.location,
        status: matched.status,
        content: matched.content,
      };
    }
    return null;
  }
}
