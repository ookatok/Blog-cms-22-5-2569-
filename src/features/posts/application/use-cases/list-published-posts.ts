/**
 * Application Layer: ListPublishedPosts Use Case
 * 
 * หน้าที่: ดึงบทความที่มีสถานะเป็น PUBLISHED พร้อมตัวเลือก Pagination และการกรองตาม Category/Tag
 */

import type { PostRepository } from "../../domain/repositories/post-repository";

export class ListPublishedPosts {
  constructor(private readonly posts: PostRepository) {}

  async execute(input: {
    page: number;
    limit: number;
    categoryId?: string;
    tagId?: string;
  }) {
    return this.posts.findPublished(input);
  }
}
