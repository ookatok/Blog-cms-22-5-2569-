/**
 * Application Layer: ListAllPosts Use Case
 * 
 * หน้าที่: ดึงบทความทั้งหมดในระบบ (ใช้ในระบบหลังบ้าน Dashboard) กรองตามผู้เขียนได้
 */

import type { PostRepository } from "../../domain/repositories/post-repository";

export class ListAllPosts {
  constructor(private readonly posts: PostRepository) {}

  async execute(input: { authorId?: string }) {
    return this.posts.findAll(input);
  }
}
