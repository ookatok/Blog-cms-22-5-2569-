/**
 * Application Layer: UpdateCategory Use Case
 * 
 * หน้าที่: ควบคุมการทำงานในการแก้ไขข้อมูลหมวดหมู่
 * - ตรวจสอบการมีอยู่และตรวจสอบความซ้ำซ้อนของ Slug หากมีการเปลี่ยนแปลง
 */

import type { CategoryRepository } from "../../domain/repositories/category-repository";
import { NotFoundError, AppError } from "@/core/errors/app-error";

export class UpdateCategory {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(input: { id: string; name: string; slug: string }) {
    const category = await this.categories.findById(input.id);
    if (!category) {
      throw new NotFoundError("ไม่พบหมวดหมู่");
    }

    if (category.slug !== input.slug.trim().toLowerCase()) {
      const existing = await this.categories.findBySlug(input.slug);
      if (existing) {
        throw new AppError("SLUG_TAKEN", "Slug หมวดหมู่นี้ถูกใช้งานแล้ว", 409);
      }
    }

    category.update({ name: input.name, slug: input.slug });
    await this.categories.save(category);
    return { id: category.id, name: category.name, slug: category.slug };
  }
}
