/**
 * Presentation/Application Bridge: Category Composition
 * 
 * หน้าที่: เป็นจุดรวมและประกอบร่าง (Composition Root) สำหรับ Use Cases ของหมวดหมู่
 * - ทำหน้าที่สร้าง instance ของ Repository และ Inject เข้าไปใน Use Cases ต่างๆ
 */

import { DrizzleCategoryRepository } from "./infrastructure/repositories/drizzle-category-repository";
import { CreateCategory } from "./application/use-cases/create-category";
import { UpdateCategory } from "./application/use-cases/update-category";
import { DeleteCategory } from "./application/use-cases/delete-category";
import { ListCategories } from "./application/use-cases/list-categories";

export function makeCategoryUseCases() {
  const repo = new DrizzleCategoryRepository();
  return {
    createCategory: new CreateCategory(repo),
    updateCategory: new UpdateCategory(repo),
    deleteCategory: new DeleteCategory(repo),
    listCategories: new ListCategories(repo),
  };
}
