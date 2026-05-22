/**
 * Database Schema: Posts Table
 * 
 * หน้าที่: กำหนดโครงสร้างตาราง posts ในฐานข้อมูล
 */

import { pgTable, uuid, varchar, text, pgEnum, timestamp, index } from "drizzle-orm/pg-core";
import { users } from "./users";
import { categories } from "./categories";

export const postStatus = pgEnum("post_status", ["DRAFT", "PUBLISHED"]);

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  content: text("content").notNull(),
  status: postStatus("status").notNull().default("DRAFT"),
  authorId: uuid("author_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  categoryId: uuid("category_id").references(() => categories.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({
  statusIdx: index("posts_status_idx").on(t.status),
}));
