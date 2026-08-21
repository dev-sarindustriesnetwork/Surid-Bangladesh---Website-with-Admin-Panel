import { db } from "@/lib/db";
import { posts as postsTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { defaultPosts } from "@/lib/db/seed";
import type { PostItem } from "@/types";

export class PostsService {
  static async getAll(): Promise<PostItem[]> {
    try {
      const rows = await db
        .select()
        .from(postsTable)
        .orderBy(desc(postsTable.createdAt));

      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          title: r.title,
          slug: r.slug,
          excerpt: r.excerpt,
          content: r.content,
          category: r.category,
          status: r.status,
          publishedAt: r.publishedAt || r.createdAt,
          featured: Boolean(r.featured),
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        }));
      }
    } catch {
      // Fallback
    }

    return defaultPosts.map((p, idx) => ({
      id: idx + 1,
      title: p.title,
      slug: p.slug || `story-${idx + 1}`,
      excerpt: p.excerpt,
      content: p.content,
      category: p.category,
      status: "PUBLISHED",
      publishedAt: new Date(),
    }));
  }

  static async getBySlug(slug: string): Promise<PostItem | null> {
    try {
      const rows = await db
        .select()
        .from(postsTable)
        .where(eq(postsTable.slug, slug))
        .limit(1);

      if (rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          title: r.title,
          slug: r.slug,
          excerpt: r.excerpt,
          content: r.content,
          category: r.category,
          status: r.status,
          publishedAt: r.publishedAt || r.createdAt,
          featured: Boolean(r.featured),
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        };
      }
    } catch {
      // Fallback
    }

    const matched = defaultPosts.find((p) => p.slug === slug);
    if (matched) {
      return {
        id: 1,
        title: matched.title,
        slug: matched.slug,
        excerpt: matched.excerpt,
        content: matched.content,
        category: matched.category,
        status: matched.status,
        publishedAt: new Date(),
        featured: Boolean(matched.featured),
      };
    }
    return null;
  }
}
