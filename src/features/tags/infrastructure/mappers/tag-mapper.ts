/**
 * Infrastructure Layer: Tag Mapper
 * 
 * หน้าที่: ทำหน้าที่แปลงข้อมูลระหว่าง Tag Database Row กับ Tag Domain Entity
 */

import { Tag } from "../../domain/entities/tag";
import type { tags } from "@/server/db/schema";

type TagRow = typeof tags.$inferSelect;

export const toEntity = (row: TagRow): Tag => {
  return Tag.rehydrate({
    id: row.id,
    name: row.name,
    slug: row.slug,
  });
};

export const toRow = (tag: Tag) => {
  return {
    id: tag.id,
    name: tag.name,
    slug: tag.slug,
  };
};
