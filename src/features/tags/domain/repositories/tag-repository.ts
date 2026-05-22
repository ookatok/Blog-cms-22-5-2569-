/**
 * Domain Layer: TagRepository Interface
 * 
 * หน้าที่: กำหนดอินเตอร์เฟสสัญญาสำหรับการเข้าถึงและจัดการข้อมูล Tag ใน Database
 */

import type { Tag } from "../entities/tag";

export interface TagRepository {
  findById(id: string): Promise<Tag | null>;
  findBySlug(slug: string): Promise<Tag | null>;
  findAll(): Promise<Tag[]>;
  save(tag: Tag): Promise<void>;
  delete(id: string): Promise<void>;
}
