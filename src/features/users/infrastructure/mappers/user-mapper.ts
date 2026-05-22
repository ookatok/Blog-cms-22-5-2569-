/**
 * Infrastructure Layer: User Mapper
 * 
 * หน้าที่: แปลงระหว่าง User Database Row กับ User Domain Entity
 */

import { User } from "../../domain/entities/user";
import type { users } from "@/server/db/schema";

type UserRow = typeof users.$inferSelect;

export const toEntity = (row: UserRow): User => {
  return User.rehydrate({
    id: row.id,
    email: row.email,
    name: row.name,
    passwordHash: row.passwordHash,
    role: row.role,
    createdAt: row.createdAt,
  });
};

export const toRow = (user: User) => {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    passwordHash: user.passwordHash,
    role: user.role,
    createdAt: user.createdAt,
  };
};
