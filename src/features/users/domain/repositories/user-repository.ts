/**
 * Domain Layer: UserRepository Interface
 * 
 * หน้าที่: สัญญาอินเตอร์เฟสสำหรับจัดการข้อมูลผู้ใช้ (User) ในฐานข้อมูล
 */

import type { User } from "../entities/user";

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
  findAll(): Promise<User[]>;
  delete(id: string): Promise<void>;
}
