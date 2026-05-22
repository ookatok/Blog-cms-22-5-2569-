/**
 * Infrastructure Layer: Category Mapper
 * 
 * หน้าที่: แปลงรูปแบบข้อมูลดิบจาก Database (Database Row) ไปเป็น Domain Entity (Category) และในทางกลับกัน
 * - ช่วยปกป้อง Domain Layer ไม่ให้รู้จักโครงสร้างตารางฐานข้อมูลจริง
 */

import { Category } from "../../domain/entities/category";
import type { categories } from "@/server/db/schema";

type CategoryRow = typeof categories.$inferSelect;

export const toEntity = (row: CategoryRow): Category => {
  return Category.rehydrate({
    id: row.id,
    name: row.name,
    slug: row.slug,
  });
};

export const toRow = (category: Category) => {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
  };
};
