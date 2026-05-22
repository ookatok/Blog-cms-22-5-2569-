/**
 * Database Schema: Categories Table
 * 
 * หน้าที่: กำหนดโครงสร้างตาราง categories ในฐานข้อมูล
 */

import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
});
