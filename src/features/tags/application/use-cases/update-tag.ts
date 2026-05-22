/**
 * Application Layer: UpdateTag Use Case
 * 
 * หน้าที่: ควบคุมการอัปเดตข้อมูลแท็ก
 */

import type { TagRepository } from "../../domain/repositories/tag-repository";
import { NotFoundError, AppError } from "@/core/errors/app-error";

export class UpdateTag {
  constructor(private readonly tags: TagRepository) {}

  async execute(input: { id: string; name: string; slug: string }) {
    const tag = await this.tags.findById(input.id);
    if (!tag) {
      throw new NotFoundError("ไม่พบแท็ก");
    }

    if (tag.slug !== input.slug.trim().toLowerCase()) {
      const existing = await this.tags.findBySlug(input.slug);
      if (existing) {
        throw new AppError("SLUG_TAKEN", "Slug แท็กนี้ถูกใช้งานแล้ว", 409);
      }
    }

    tag.update({ name: input.name, slug: input.slug });
    await this.tags.save(tag);
    return { id: tag.id, name: tag.name, slug: tag.slug };
  }
}
