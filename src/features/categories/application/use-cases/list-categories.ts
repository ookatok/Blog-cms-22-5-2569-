/**
 * Application Layer: ListCategories Use Case
 * 
 * หน้าที่: ดึงข้อมูลหมวดหมู่ทั้งหมดในระบบเพื่อนำไปใช้งาน
 */

import type { CategoryRepository } from "../../domain/repositories/category-repository";

export class ListCategories {
  constructor(private readonly categories: CategoryRepository) {}

  async execute() {
    const list = await this.categories.findAll();
    return list.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
    }));
  }
}
