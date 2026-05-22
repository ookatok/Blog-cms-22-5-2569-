/**
 * Domain Layer: PostRepository Interface
 * 
 * หน้าที่: กำหนดอินเตอร์เฟสสัญญา (Contract) สำหรับการเข้าถึงและจัดการข้อมูล Post ในแหล่งเก็บข้อมูล (Database)
 * - กำหนดแบบ Abstract เมธอดที่จำเป็น เช่น ค้นหาข้อมูล, บันทึกข้อมูล หรือลบข้อมูล
 * - ถูกประกาศไว้ใน Domain Layer เพื่อให้ Application Layer (Use Cases) เรียกใช้งานโดยไม่ต้องรู้ว่าข้างหลังใช้ Database อะไร
 * - จะมีชั้น Infrastructure (Drizzle Repository) มาเป็นผู้ลงมือทำจริง (Implement)
 */

import type { Post } from "../entities/post";

export interface PostTagItem {
  id: string;
  name: string;
  slug: string;
}

export interface PostListItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: "DRAFT" | "PUBLISHED";
  authorId: string;
  authorName: string;
  categoryId: string | null;
  categoryName: string | null;
  createdAt: Date;
  tags: PostTagItem[];
}

export interface PostRepository {
  findById(id: string): Promise<Post | null>;
  findBySlug(slug: string): Promise<PostListItem | null>;
  findDetailsById(id: string): Promise<PostListItem | null>;
  findPublished(opts: {
    page: number;
    limit: number;
    categoryId?: string;
    tagId?: string;
  }): Promise<{ items: PostListItem[]; total: number }>;
  findAll(opts?: { authorId?: string }): Promise<PostListItem[]>;
  save(post: Post, tagIds?: string[]): Promise<void>;
  delete(id: string): Promise<void>;
}
