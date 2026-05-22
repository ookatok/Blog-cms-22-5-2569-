/**
 * Application Layer: RegisterUser Use Case
 * 
 * หน้าที่: ควบคุมกระบวนการลงทะเบียนผู้ใช้ใหม่
 * - ตรวจสอบอีเมลซ้ำซ้อน
 * - เข้ารหัสผ่านโดยใช้ PasswordHasher ที่ถูกฉีดเข้ามา (DI)
 * - บันทึกผู้ใช้ใหม่ลงฐานข้อมูล
 */

import type { UserRepository } from "@/features/users/domain/repositories/user-repository";
import type { PasswordHasher } from "../../domain/repositories/password-hasher";
import { User } from "@/features/users/domain/entities/user";
import { AppError } from "@/core/errors/app-error";

export class RegisterUser {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher
  ) {}

  async execute(input: { email: string; name: string; password: string }) {
    if (!input.email || !input.name || !input.password) {
      throw new AppError("BAD_REQUEST", "กรุณากรอกข้อมูลให้ครบถ้วน", 400);
    }
    if (input.password.length < 6) {
      throw new AppError("BAD_REQUEST", "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร", 400);
    }

    const exists = await this.users.findByEmail(input.email);
    if (exists) {
      throw new AppError("EMAIL_TAKEN", "อีเมลนี้ถูกใช้แล้ว", 409);
    }
    
    const passwordHash = await this.hasher.hash(input.password);
    const user = User.create({
      email: input.email,
      name: input.name,
      passwordHash,
      role: "AUTHOR",
    });
    
    await this.users.save(user);

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}
