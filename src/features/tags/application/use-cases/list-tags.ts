/**
 * Application Layer: ListTags Use Case
 * 
 * หน้าที่: ดึงรายการแท็กทั้งหมดที่มีอยู่ในระบบ
 */

import type { TagRepository } from "../../domain/repositories/tag-repository";

export class ListTags {
  constructor(private readonly tags: TagRepository) {}

  async execute() {
    const list = await this.tags.findAll();
    return list.map((t) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
    }));
  }
}
