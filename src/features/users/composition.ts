/**
 * Presentation/Application Bridge: User Composition
 * 
 * หน้าที่: Composition Root สำหรับจัดการ Use Cases ของผู้ใช้
 */

import { DrizzleUserRepository } from "./infrastructure/repositories/drizzle-user-repository";
import { ListUsers } from "./application/use-cases/list-users";
import { ChangeUserRole } from "./application/use-cases/change-user-role";

export function makeUserUseCases() {
  const repo = new DrizzleUserRepository();
  return {
    listUsers: new ListUsers(repo),
    changeUserRole: new ChangeUserRole(repo),
  };
}
