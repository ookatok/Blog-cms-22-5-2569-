/**
 * Infrastructure Layer: DrizzlePostRepository
 * 
 * หน้าที่: Implement อินเตอร์เฟส PostRepository (จาก Domain Layer)
 * โดยใช้ Drizzle ORM ในการจัดการข้อมูลบทความ (Posts) ในฐานข้อมูล PostgreSQL
 * 
 * หลักการ Clean Architecture:
 * - อยู่ในชั้น Infrastructure (นอกสุด) จึงสามารถ import Drizzle ORM และ @/server/db ได้
 * - คืนค่าผลลัพธ์กลับไปเป็น Domain Entity (Post) หรือ DTO (PostListItem) โดยใช้ Mapper หรือฟังก์ชันแปลงข้อมูล
 * - ป้องกันไม่ให้โครงสร้างตารางของ Database หลุดรอดเข้าไปใน Domain/Application Layer
 */

import { eq, and, sql, desc, exists } from "drizzle-orm";
import { db } from "@/server/db";
import { posts, postsToTags } from "@/server/db/schema";
import type { PostRepository, PostListItem } from "../../domain/repositories/post-repository";
import { Post } from "../../domain/entities/post";

// กำหนด Type ของผลลัพธ์จาก Drizzle Query เพื่อทำ Type Mapping แทนการใช้ `any`
interface PostQueryRow {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: "DRAFT" | "PUBLISHED";
  authorId: string;
  categoryId: string | null;
  createdAt: Date;
  author?: {
    id: string;
    name: string;
  } | null;
  category?: {
    id: string;
    name: string;
    slug: string;
  } | null;
  tags?: {
    tag: {
      id: string;
      name: string;
      slug: string;
    };
  }[] | null;
}

export class DrizzlePostRepository implements PostRepository {
  // ฟังก์ชันแปลงข้อมูลดิบจาก Database Row เป็น DTO (PostListItem) สำหรับนำไปใช้ในฝั่ง Presentation
  private mapRowToListItem(row: PostQueryRow): PostListItem {
    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      content: row.content,
      status: row.status,
      authorId: row.authorId,
      authorName: row.author?.name || "Unknown",
      categoryId: row.categoryId,
      categoryName: row.category?.name || null,
      createdAt: row.createdAt,
      tags: (row.tags || []).map((pt) => ({
        id: pt.tag.id,
        name: pt.tag.name,
        slug: pt.tag.slug,
      })),
    };
  }


  async findById(id: string): Promise<Post | null> {
    const row = await db.query.posts.findFirst({
      where: eq(posts.id, id),
    });
    if (!row) return null;
    return Post.rehydrate({
      id: row.id,
      title: row.title,
      slug: row.slug,
      content: row.content,
      status: row.status,
      authorId: row.authorId,
      categoryId: row.categoryId,
      createdAt: row.createdAt,
    });
  }

  async findBySlug(slug: string): Promise<PostListItem | null> {
    const row = await db.query.posts.findFirst({
      where: eq(posts.slug, slug.toLowerCase().trim()),
      with: {
        author: { columns: { id: true, name: true } },
        category: true,
        tags: { with: { tag: true } },
      },
    });
    return row ? this.mapRowToListItem(row) : null;
  }

  async findDetailsById(id: string): Promise<PostListItem | null> {
    const row = await db.query.posts.findFirst({
      where: eq(posts.id, id),
      with: {
        author: { columns: { id: true, name: true } },
        category: true,
        tags: { with: { tag: true } },
      },
    });
    return row ? this.mapRowToListItem(row) : null;
  }

  async findPublished(opts: {
    page: number;
    limit: number;
    categoryId?: string;
    tagId?: string;
  }): Promise<{ items: PostListItem[]; total: number }> {
    const offset = (opts.page - 1) * opts.limit;
    const conditions = [eq(posts.status, "PUBLISHED")];

    if (opts.categoryId) {
      conditions.push(eq(posts.categoryId, opts.categoryId));
    }

    if (opts.tagId) {
      conditions.push(
        exists(
          db
            .select()
            .from(postsToTags)
            .where(
              and(
                eq(postsToTags.postId, posts.id),
                eq(postsToTags.tagId, opts.tagId)
              )
            )
        )
      );
    }

    const whereClause = and(...conditions);

    const rows = await db.query.posts.findMany({
      where: whereClause,
      orderBy: [desc(posts.createdAt)],
      limit: opts.limit,
      offset,
      with: {
        author: { columns: { id: true, name: true } },
        category: true,
        tags: { with: { tag: true } },
      },
    });

    const countResult = await db
      .select({ count: sql<number>`cast(count(*) as integer)` })
      .from(posts)
      .where(whereClause);
    const total = countResult[0]?.count ?? 0;

    return {
      items: rows.map((r) => this.mapRowToListItem(r)),
      total,
    };
  }

  async findAll(opts?: { authorId?: string }): Promise<PostListItem[]> {
    const conditions = [];
    if (opts?.authorId) {
      conditions.push(eq(posts.authorId, opts.authorId));
    }
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const rows = await db.query.posts.findMany({
      where: whereClause,
      orderBy: [desc(posts.createdAt)],
      with: {
        author: { columns: { id: true, name: true } },
        category: true,
        tags: { with: { tag: true } },
      },
    });

    return rows.map((r) => this.mapRowToListItem(r));
  }

  async save(post: Post, tagIds?: string[]): Promise<void> {
    const row = {
      id: post.id,
      title: post.title,
      slug: post.slug,
      content: post.content,
      status: post.status,
      authorId: post.authorId,
      categoryId: post.categoryId,
      createdAt: post.createdAt,
    };

    await db.transaction(async (tx) => {
      await tx.insert(posts).values(row).onConflictDoUpdate({
        target: posts.id,
        set: row,
      });

      if (tagIds !== undefined) {
        await tx.delete(postsToTags).where(eq(postsToTags.postId, post.id));
        if (tagIds.length > 0) {
          await tx.insert(postsToTags).values(
            tagIds.map((tagId) => ({
              postId: post.id,
              tagId: tagId,
            }))
          );
        }
      }
    });
  }

  async delete(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }
}
