/**
 * Database Schema: Users Table
 * 
 * หน้าที่: กำหนดโครงสร้างตาราง users ในฐานข้อมูล
 */

import { pgTable, uuid, varchar, text, pgEnum, timestamp } from "drizzle-orm/pg-core";

export const userRole = pgEnum("user_role", ["ADMIN", "AUTHOR"]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  passwordHash: text("password_hash").notNull(),
  role: userRole("role").notNull().default("AUTHOR"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
