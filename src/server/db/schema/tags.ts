/**
 * Database Schema: Tags Table
 * 
 * หน้าที่: กำหนดโครงสร้างตาราง tags ในฐานข้อมูล
 */

import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const tags = pgTable("tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 80 }).notNull().unique(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
});
