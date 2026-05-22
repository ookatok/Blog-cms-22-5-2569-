/**
 * Application Layer: CreateCategory Use Case
 * 
 * หน้าที่: ควบคุมการทำงาน (Workflow) ในการสร้างหมวดหมู่ใหม่
 * - ตรวจสอบความซ้ำซ้อนของ Slug ผ่าน Repository
 * - สร้าง Entity Category และบันทึกผ่าน Repository
 */

import type { CategoryRepository } from "../../domain/repositories/category-repository";
import { Category } from "../../domain/entities/category";
import { AppError } from "@/core/errors/app-error";

export class CreateCategory {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(input: { name: string; slug: string }) {
    const existing = await this.categories.findBySlug(input.slug);
    if (existing) {
      throw new AppError("SLUG_TAKEN", "Slug หมวดหมู่นี้ถูกใช้งานแล้ว", 409);
    }
    const category = Category.create(input);
    await this.categories.save(category);
    return { id: category.id, name: category.name, slug: category.slug };
  }
}
