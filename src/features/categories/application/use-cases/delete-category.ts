/**
 * Application Layer: DeleteCategory Use Case
 * 
 * หน้าที่: ควบคุมการทำงานในการลบหมวดหมู่
 * - ตรวจสอบการมีอยู่ของหมวดหมู่ก่อนลบ
 */

import type { CategoryRepository } from "../../domain/repositories/category-repository";
import { NotFoundError } from "@/core/errors/app-error";

export class DeleteCategory {
  constructor(private readonly categories: CategoryRepository) {}

  async execute(id: string) {
    const category = await this.categories.findById(id);
    if (!category) {
      throw new NotFoundError("ไม่พบหมวดหมู่");
    }
    await this.categories.delete(id);
    return { success: true };
  }
}
