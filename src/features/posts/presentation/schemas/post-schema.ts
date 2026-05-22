/**
 * Presentation Layer: Post Zod Schema
 * 
 * หน้าที่: Validate ข้อมูลบทความก่อนทำการสร้างหรือแก้ไข เช่น ตรวจสอบว่าใส่ Slug ถูกฟอร์แมต
 */

import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().min(3, "หัวข้อต้องมีความยาวอย่างน้อย 3 ตัวอักษร"),
  slug: z
    .string()
    .min(1, "กรุณากรอก slug")
    .regex(/^[a-z0-9-]+$/, "Slug ต้องประกอบด้วยตัวอักษรภาษาอังกฤษพิมพ์เล็ก ตัวเลข หรือเครื่องหมายขีดกลาง (-) เท่านั้น"),
  content: z.string(),
  categoryId: z.string().uuid("หมวดหมู่ไม่ถูกต้อง").nullable().optional(),
  tagIds: z.array(z.string().uuid()).optional(),
});

export const updatePostSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, "หัวข้อต้องมีความยาวอย่างน้อย 3 ตัวอักษร"),
  slug: z
    .string()
    .min(1, "กรุณากรอก slug")
    .regex(/^[a-z0-9-]+$/, "Slug ต้องประกอบด้วยตัวอักษรภาษาอังกฤษพิมพ์เล็ก ตัวเลข หรือเครื่องหมายขีดกลาง (-) เท่านั้น"),
  content: z.string(),
  categoryId: z.string().uuid("หมวดหมู่ไม่ถูกต้อง").nullable().optional(),
  tagIds: z.array(z.string().uuid()).optional(),
});

export const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  categoryId: z.string().uuid().optional(),
  tagId: z.string().uuid().optional(),
});
