/**
 * Infrastructure Layer: DrizzleUserRepository
 * 
 * หน้าที่: ดึงข้อมูลและบันทึกผู้ใช้ลง PostgreSQL ผ่าน Drizzle ORM
 */

import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import type { UserRepository } from "../../domain/repositories/user-repository";
import { User } from "../../domain/entities/user";
import { toEntity, toRow } from "../mappers/user-mapper";

export class DrizzleUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const row = await db.query.users.findFirst({
      where: eq(users.id, id),
    });
    return row ? toEntity(row) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await db.query.users.findFirst({
      where: eq(users.email, email.toLowerCase().trim()),
    });
    return row ? toEntity(row) : null;
  }

  async save(user: User): Promise<void> {
    const row = toRow(user);
    await db.insert(users).values(row).onConflictDoUpdate({
      target: users.id,
      set: row,
    });
  }

  async findAll(): Promise<User[]> {
    const rows = await db.query.users.findMany({
      orderBy: (u, { desc }) => desc(u.createdAt),
    });
    return rows.map(toEntity);
  }

  async delete(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }
}
