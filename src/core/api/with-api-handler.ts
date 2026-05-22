/**
 * Core API Helper: withApiHandler
 * 
 * หน้าที่: เป็น Wrapper (Higher-Order Function) ครอบ API Route Handlers ใน Next.js 
 * เพื่อช่วยจัดการเรื่อง Error Handling และ Validation อย่างเป็นระบบแบบรวมศูนย์ (Centralized)
 * 
 * การทำงาน:
 * - รันฟังก์ชัน Handler หลักภายใต้ try-catch block
 * - ดักจับ ZodError (Validation Error) แล้วแปลงเป็น HTTP 422
 * - ดักจับ AppError (Custom Application Error) เพื่อตอบกลับด้วย Status และ Code ที่กำหนด
 * - ดักจับ Error อื่นๆ (Unhandled Error) พร้อมทำ Logging และตอบกลับด้วย HTTP 500
 */

import { ZodError } from "zod";
import { AppError } from "@/core/errors/app-error";
import { fail } from "./response";
import { logger } from "@/core/logger";

// กำหนด Type ของ Next.js Route Context โดยหลีกเลี่ยงการใช้ `any` เพื่อให้ผ่านการตรวจสอบ TypeScript Lint
type RouteContext = {
  params: Promise<Record<string, string | string[] | undefined>>;
};

type Handler = (req: Request, ctx: RouteContext) => Promise<Response>;

export function withApiHandler(handler: Handler): Handler {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof ZodError) {
        return fail("VALIDATION", "ข้อมูลไม่ถูกต้อง", 422, err.flatten());
      }
      if (err instanceof AppError) {
        return fail(err.code, err.message, err.status, err.details);
      }
      logger.error("unhandled route error", {
        err: err instanceof Error ? { message: err.message, stack: err.stack } : err,
      });
      return fail("INTERNAL", "เกิดข้อผิดพลาดภายในระบบ", 500);
    }
  };
}

