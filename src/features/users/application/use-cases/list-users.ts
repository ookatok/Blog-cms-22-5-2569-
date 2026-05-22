/**
 * Application Layer: ListUsers Use Case
 * 
 * หน้าที่: ดึงข้อมูลผู้ใช้งานทั้งหมดเพื่อใช้แสดงผลในตารางผู้ใช้ฝั่ง Dashboard (ADMIN เท่านั้น)
 */

import type { UserRepository } from "../../domain/repositories/user-repository";

export class ListUsers {
  constructor(private readonly users: UserRepository) {}

  async execute() {
    const list = await this.users.findAll();
    return list.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      role: u.role,
      createdAt: u.createdAt,
    }));
  }
}
