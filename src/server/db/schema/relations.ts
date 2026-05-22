/**
 * Database Schema: Relationships Mapping
 * 
 * หน้าที่: กำหนดความสัมพันธ์ในรูปแบบ Drizzle Relations เพื่อให้สามารถดึงข้อมูลแบบ Nesting (เช่น post พร้อม tags) ได้ง่ายขึ้น
 */

import { relations } from "drizzle-orm";
import { users } from "./users";
import { posts } from "./posts";
import { categories } from "./categories";
import { tags } from "./tags";
import { postsToTags } from "./posts-to-tags";

export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one, many }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id],
  }),
  category: one(categories, {
    fields: [posts.categoryId],
    references: [categories.id],
  }),
  tags: many(postsToTags),
}));

export const tagsRelations = relations(tags, ({ many }) => ({
  posts: many(postsToTags),
}));

export const postsToTagsRelations = relations(postsToTags, ({ one }) => ({
  post: one(posts, {
    fields: [postsToTags.postId],
    references: [posts.id],
  }),
  tag: one(tags, {
    fields: [postsToTags.tagId],
    references: [tags.id],
  }),
}));
