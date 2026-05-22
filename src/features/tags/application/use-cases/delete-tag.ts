/**
 * Application Layer: DeleteTag Use Case
 * 
 * หน้าที่: ควบคุมการลบแท็กออกจากระบบ
 */

import type { TagRepository } from "../../domain/repositories/tag-repository";
import { NotFoundError } from "@/core/errors/app-error";

export class DeleteTag {
  constructor(private readonly tags: TagRepository) {}

  async execute(id: string) {
    const tag = await this.tags.findById(id);
    if (!tag) {
      throw new NotFoundError("ไม่พบแท็ก");
    }
    await this.tags.delete(id);
    return { success: true };
  }
}
