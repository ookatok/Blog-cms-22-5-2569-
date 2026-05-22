/**
 * Application Layer: ChangeUserRole Use Case
 * 
 * หน้าที่: ควบคุมสิทธิ์และขั้นตอนการเปลี่ยนบทบาทของผู้ใช้งาน (เช่น จาก AUTHOR เป็น ADMIN หรือกลับกัน)
 * - ตรวจสอบสิทธิ์ผู้ทำรายการ (ต้องเป็น ADMIN เท่านั้น)
 */

import type { UserRepository } from "../../domain/repositories/user-repository";
import { NotFoundError, ForbiddenError } from "@/core/errors/app-error";
import type { UserRole } from "../../domain/entities/user";

export class ChangeUserRole {
  constructor(private readonly users: UserRepository) {}

  async execute(input: {
    userId: string;
    newRole: UserRole;
    actor: { id: string; role: string };
  }) {
    if (input.actor.role !== "ADMIN") {
      throw new ForbiddenError("คุณไม่มีสิทธิ์เปลี่ยนบทบาทผู้ใช้");
    }

    const user = await this.users.findById(input.userId);
    if (!user) {
      throw new NotFoundError("ไม่พบผู้ใช้งาน");
    }

    user.changeRole(input.newRole);
    await this.users.save(user);

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}
