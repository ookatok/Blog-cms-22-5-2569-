/**
 * Application Layer: ValidateLogin Use Case
 * 
 * หน้าที่: ตรวจสอบความถูกต้องของบัญชีผู้ใช้เมื่อทำการ Login
 * - เปรียบเทียบรหัสผ่านด้วย PasswordHasher
 * - คืนข้อมูลผู้ใช้งาน (ยกเว้นรหัสผ่าน) หากตรวจสอบสำเร็จ
 */

import type { UserRepository } from "@/features/users/domain/repositories/user-repository";
import type { PasswordHasher } from "../../domain/repositories/password-hasher";
import { AppError } from "@/core/errors/app-error";

export class ValidateLogin {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher
  ) {}

  async execute(input: { email: string; password: string }) {
    if (!input.email || !input.password) {
      throw new AppError("BAD_REQUEST", "กรุณากรอกอีเมลและรหัสผ่าน", 400);
    }

    const user = await this.users.findByEmail(input.email);
    if (!user) {
      throw new AppError("INVALID_CREDENTIALS", "อีเมลหรือรหัสผ่านไม่ถูกต้อง", 401);
    }

    const isValid = await this.hasher.verify(input.password, user.passwordHash);
    if (!isValid) {
      throw new AppError("INVALID_CREDENTIALS", "อีเมลหรือรหัสผ่านไม่ถูกต้อง", 401);
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}
