/**
 * Infrastructure Layer: DrizzleCategoryRepository
 * 
 * หน้าที่: Implement อินเตอร์เฟส CategoryRepository (จาก Domain Layer)
 * - ใช้ Drizzle ORM ในการติดต่อฐานข้อมูล PostgreSQL จริง
 */

import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { categories } from "@/server/db/schema";
import type { CategoryRepository } from "../../domain/repositories/category-repository";
import { Category } from "../../domain/entities/category";
import { toEntity, toRow } from "../mappers/category-mapper";

export class DrizzleCategoryRepository implements CategoryRepository {
  async findById(id: string): Promise<Category | null> {
    const row = await db.query.categories.findFirst({
      where: eq(categories.id, id),
    });
    return row ? toEntity(row) : null;
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const row = await db.query.categories.findFirst({
      where: eq(categories.slug, slug.toLowerCase().trim()),
    });
    return row ? toEntity(row) : null;
  }

  async findAll(): Promise<Category[]> {
    const rows = await db.query.categories.findMany({
      orderBy: (c, { asc }) => asc(c.name),
    });
    return rows.map(toEntity);
  }

  async save(category: Category): Promise<void> {
    const row = toRow(category);
    await db.insert(categories).values(row).onConflictDoUpdate({
      target: categories.id,
      set: row,
    });
  }

  async delete(id: string): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }
}
