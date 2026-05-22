/**
 * Presentation Layer: Category Zod Schema
 * 
 * หน้าที่: ตรวจสอบความถูกต้องของข้อมูล (Validation) ขาเข้าของหมวดหมู่ ทั้งฝั่ง Client และ Server API
 */

import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "ชื่อหมวดหมู่ต้องมีความยาวอย่างน้อย 2 ตัวอักษร"),
  slug: z
    .string()
    .min(1, "กรุณากรอก slug")
    .regex(/^[a-z0-9-]+$/, "Slug ต้องประกอบด้วยตัวอักษรภาษาอังกฤษพิมพ์เล็ก ตัวเลข หรือเครื่องหมายขีดกลาง (-) เท่านั้น"),
});
