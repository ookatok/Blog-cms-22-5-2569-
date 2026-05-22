/**
 * Presentation Layer: User Zod Schema
 * 
 * หน้าที่: ตรวจสอบข้อมูลเมื่ออัปเดตข้อมูลผู้ใช้งาน
 */

import { z } from "zod";

export const changeRoleSchema = z.object({
  role: z.enum(["ADMIN", "AUTHOR"], {
    errorMap: () => ({ message: "บทบาทผู้ใช้ต้องเป็น ADMIN หรือ AUTHOR เท่านั้น" }),
  }),
});
