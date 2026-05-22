/**
 * Application Layer: GetPostById Use Case
 * 
 * หน้าที่: ดึงข้อมูลรายละเอียดของบทความด้วย ID รวมข้อมูล Categories, Tags และผู้เขียน
 */

import type { PostRepository } from "../../domain/repositories/post-repository";
import { NotFoundError } from "@/core/errors/app-error";

export class GetPostById {
  constructor(private readonly posts: PostRepository) {}

  async execute(id: string) {
    const post = await this.posts.findDetailsById(id);
    if (!post) {
      throw new NotFoundError("ไม่พบบทความ");
    }
    return post;
  }
}
