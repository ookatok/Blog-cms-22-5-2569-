/**
 * Application Layer: GetPostBySlug Use Case
 * 
 * หน้าที่: ดึงบทความเดี่ยวด้วย Slug เพื่อใช้แสดงในหน้า Public Blog อ่านบทความ
 */

import type { PostRepository } from "../../domain/repositories/post-repository";
import { NotFoundError } from "@/core/errors/app-error";

export class GetPostBySlug {
  constructor(private readonly posts: PostRepository) {}

  async execute(slug: string) {
    const post = await this.posts.findBySlug(slug);
    if (!post) {
      throw new NotFoundError("ไม่พบบทความ");
    }
    return post;
  }
}
