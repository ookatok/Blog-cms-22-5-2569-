/**
 * Application Layer: UpdatePost Use Case
 * 
 * หน้าที่: ควบคุมการแก้ไขข้อมูลบทความ (หัวข้อ, slug, เนื้อหา, หมวดหมู่, และแท็ก)
 * - ตรวจสอบสิทธิ์ (Authorization) และเช็ค Slug ซ้ำซ้อนก่อนอัปเดต
 */

import type { PostRepository } from "../../domain/repositories/post-repository";
import { AppError, NotFoundError, ForbiddenError } from "@/core/errors/app-error";

export class UpdatePost {
  constructor(private readonly posts: PostRepository) {}

  async execute(input: {
    id: string;
    title: string;
    slug: string;
    content: string;
    categoryId?: string | null;
    tagIds?: string[];
    actor: { id: string; role: "ADMIN" | "AUTHOR" };
  }) {
    const post = await this.posts.findById(input.id);
    if (!post) {
      throw new NotFoundError("ไม่พบบทความ");
    }

    const isOwner = post.authorId === input.actor.id;
    if (!isOwner && input.actor.role !== "ADMIN") {
      throw new ForbiddenError("คุณไม่มีสิทธิ์แก้ไขบทความของคนอื่น");
    }

    if (post.slug !== input.slug.trim().toLowerCase()) {
      const existing = await this.posts.findBySlug(input.slug);
      if (existing) {
        throw new AppError("SLUG_TAKEN", "Slug นี้ถูกใช้งานแล้ว", 409);
      }
    }

    post.update({
      title: input.title,
      slug: input.slug,
      content: input.content,
      categoryId: input.categoryId,
    });

    await this.posts.save(post, input.tagIds);

    return {
      id: post.id,
      title: post.title,
      slug: post.slug,
      status: post.status,
    };
  }
}
