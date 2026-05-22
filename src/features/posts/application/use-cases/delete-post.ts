/**
 * Application Layer: DeletePost Use Case
 * 
 * หน้าที่: จัดการลบบทความ
 * - ตรวจสอบความปลอดภัย (Authorization): เฉพาะเจ้าของบทความ (Author) หรือ ADMIN เท่านั้นที่ลบได้
 */

import type { PostRepository } from "../../domain/repositories/post-repository";
import { NotFoundError, ForbiddenError } from "@/core/errors/app-error";

export class DeletePost {
  constructor(private readonly posts: PostRepository) {}

  async execute(input: {
    postId: string;
    actor: { id: string; role: "ADMIN" | "AUTHOR" };
  }) {
    const post = await this.posts.findById(input.postId);
    if (!post) {
      throw new NotFoundError("ไม่พบบทความ");
    }

    const isOwner = post.authorId === input.actor.id;
    if (!isOwner && input.actor.role !== "ADMIN") {
      throw new ForbiddenError("คุณไม่มีสิทธิ์ลบบทความของคนอื่น");
    }

    await this.posts.delete(input.postId);
    return { success: true };
  }
}
