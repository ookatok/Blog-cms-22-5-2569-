/**
 * Application Layer: PublishPost Use Case
 * 
 * หน้าที่: ควบคุมการเปลี่ยนสถานะของบทความให้เป็น PUBLISHED (เผยแพร่) หรือ DRAFT (ร่าง)
 * - มีการตรวจสอบสิทธิ์ความเป็นเจ้าของบทความ (Owner) หรือสิทธิ์ ADMIN
 */

import type { PostRepository } from "../../domain/repositories/post-repository";
import { NotFoundError, ForbiddenError } from "@/core/errors/app-error";

export class PublishPost {
  constructor(private readonly posts: PostRepository) {}

  async execute(input: {
    postId: string;
    publish: boolean;
    actor: { id: string; role: "ADMIN" | "AUTHOR" };
  }) {
    const post = await this.posts.findById(input.postId);
    if (!post) {
      throw new NotFoundError("ไม่พบบทความ");
    }

    const isOwner = post.authorId === input.actor.id;
    if (!isOwner && input.actor.role !== "ADMIN") {
      throw new ForbiddenError("คุณไม่มีสิทธิ์แก้ไขบทความของคนอื่น");
    }

    if (input.publish) {
      post.publish();
    } else {
      post.draft();
    }

    await this.posts.save(post);
    return { id: post.id, status: post.status };
  }
}
