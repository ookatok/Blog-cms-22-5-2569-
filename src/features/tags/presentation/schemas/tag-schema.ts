/**
 * Presentation Layer: Tag Zod Schema
 * 
 * หน้าที่: ใช้ Validate รูปแบบข้อมูลแท็ก เช่น ห้ามมีตัวพิมพ์ใหญ่ใน Slug
 */

import { z } from "zod";

export const tagSchema = z.object({
  name: z.string().min(1, "ชื่อแท็กต้องไม่ว่างเปล่า"),
  slug: z
    .string()
    .min(1, "กรุณากรอก slug")
    .regex(/^[a-z0-9-]+$/, "Slug ต้องประกอบด้วยตัวอักษรภาษาอังกฤษพิมพ์เล็ก ตัวเลข หรือเครื่องหมายขีดกลาง (-) เท่านั้น"),
});
