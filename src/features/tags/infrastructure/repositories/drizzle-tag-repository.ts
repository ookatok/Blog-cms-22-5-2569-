/**
 * Infrastructure Layer: DrizzleTagRepository
 * 
 * หน้าที่: จัดการข้อมูลแท็กกับฐานข้อมูล PostgreSQL จริงผ่าน Drizzle ORM
 */

import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { tags } from "@/server/db/schema";
import type { TagRepository } from "../../domain/repositories/tag-repository";
import { Tag } from "../../domain/entities/tag";
import { toEntity, toRow } from "../mappers/tag-mapper";

export class DrizzleTagRepository implements TagRepository {
  async findById(id: string): Promise<Tag | null> {
    const row = await db.query.tags.findFirst({
      where: eq(tags.id, id),
    });
    return row ? toEntity(row) : null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    const row = await db.query.tags.findFirst({
      where: eq(tags.slug, slug.toLowerCase().trim()),
    });
    return row ? toEntity(row) : null;
  }

  async findAll(): Promise<Tag[]> {
    const rows = await db.query.tags.findMany({
      orderBy: (t, { asc }) => asc(t.name),
    });
    return rows.map(toEntity);
  }

  async save(tag: Tag): Promise<void> {
    const row = toRow(tag);
    await db.insert(tags).values(row).onConflictDoUpdate({
      target: tags.id,
      set: row,
    });
  }

  async delete(id: string): Promise<void> {
    await db.delete(tags).where(eq(tags.id, id));
  }
}
