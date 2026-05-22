/**
 * Presentation/Application Bridge: Tag Composition
 * 
 * หน้าที่: Composition Root สำหรับรวบรวม Use Cases ของแท็กและ Inject Repository
 */

import { DrizzleTagRepository } from "./infrastructure/repositories/drizzle-tag-repository";
import { CreateTag } from "./application/use-cases/create-tag";
import { UpdateTag } from "./application/use-cases/update-tag";
import { DeleteTag } from "./application/use-cases/delete-tag";
import { ListTags } from "./application/use-cases/list-tags";

export function makeTagUseCases() {
  const repo = new DrizzleTagRepository();
  return {
    createTag: new CreateTag(repo),
    updateTag: new UpdateTag(repo),
    deleteTag: new DeleteTag(repo),
    listTags: new ListTags(repo),
  };
}
