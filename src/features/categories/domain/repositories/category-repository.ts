/**
 * Domain Layer: CategoryRepository Interface
 * 
 * หน้าที่: กำหนดอินเตอร์เฟสสัญญา (Contract) สำหรับการเข้าถึงและจัดการข้อมูล Category ใน Database
 * - ถูกประกาศใน Domain Layer เพื่อให้ Use Cases เรียกใช้โดยไม่ต้องกังวลเรื่องการเชื่อมต่อฐานข้อมูลจริง
 */

import type { Category } from "../entities/category";

export interface CategoryRepository {
  findById(id: string): Promise<Category | null>;
  findBySlug(slug: string): Promise<Category | null>;
  findAll(): Promise<Category[]>;
  save(category: Category): Promise<void>;
  delete(id: string): Promise<void>;
}
