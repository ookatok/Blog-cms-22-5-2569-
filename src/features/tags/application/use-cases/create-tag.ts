/**
 * Application Layer: CreateTag Use Case
 * 
 * หน้าที่: ควบคุมกระบวนการสร้างแท็กใหม่ และป้องกันความซ้ำซ้อนของ Slug
 */

import type { TagRepository } from "../../domain/repositories/tag-repository";
import { Tag } from "../../domain/entities/tag";
import { AppError } from "@/core/errors/app-error";

export class CreateTag {
  constructor(private readonly tags: TagRepository) {}

  async execute(input: { name: string; slug: string }) {
    const existing = await this.tags.findBySlug(input.slug);
    if (existing) {
      throw new AppError("SLUG_TAKEN", "Slug แท็กนี้ถูกใช้งานแล้ว", 409);
    }
    const tag = Tag.create(input);
    await this.tags.save(tag);
    return { id: tag.id, name: tag.name, slug: tag.slug };
  }
}
