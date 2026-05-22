/**
 * Presentation Layer: Auth Zod Schemas
 * 
 * หน้าที่: ตรวจสอบรูปแบบข้อมูล Login และ Register (เช่น อีเมลต้องถูกต้อง, รหัสผ่านขั้นต่ำ 6 ตัวอักษร)
 */

import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
});

export const registerSchema = z.object({
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  name: z.string().min(2, "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร"),
  password: z.string().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
});
