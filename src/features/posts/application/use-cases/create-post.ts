/**
 * Application Layer: CreatePost Use Case
 * 
 * หน้าที่: ควบคุม Workflow หรือ Business Logic ในการสร้างบทความใหม่ (Post)
 * - ดำเนินการตามกฎทางธุรกิจ เช่น ตรวจสอบ Slug ซ้ำผ่าน Repository
 * - ใช้ Domain Entity (`Post.create`) ในการจัดสร้างออบเจกต์และทำข้อมูลให้ถูกต้อง
 * - บันทึกผลลัพธ์ผ่าน Repository และส่งข้อมูลกลับออกไป
 * - ใช้ Dependency Injection (DI) รับ Repository อินเตอร์เฟสมาทำงานจริงผ่าน Constructor
 */

import type { PostRepository } from "../../domain/repositories/post-repository";
import { Post } from "../../domain/entities/post";
import { AppError } from "@/core/errors/app-error";

export class CreatePost {
  constructor(private readonly posts: PostRepository) {}

  async execute(input: {
    title: string;
    slug: string;
    content: string;
    authorId: string;
    categoryId?: string | null;
    tagIds?: string[];
  }) {
    const existing = await this.posts.findBySlug(input.slug);
    if (existing) {
      throw new AppError("SLUG_TAKEN", "Slug นี้ถูกใช้งานแล้ว", 409);
    }

    const post = Post.create({
      title: input.title,
      slug: input.slug,
      content: input.content,
      authorId: input.authorId,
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
