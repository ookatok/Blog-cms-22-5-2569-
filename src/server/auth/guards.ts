/**
 * Security Module: Authentication Guards
 * 
 * หน้าที่: ป้องกันการเข้าถึง Endpoint (API / page) และตรวจสอบ Role
 * - ตรวจสอบ Session และเงื่อนไขการเป็นเจ้าของบทความ
 */

import { auth } from "@/server/auth";
import { UnauthorizedError, ForbiddenError } from "@/core/errors/app-error";

export type Role = "ADMIN" | "AUTHOR";
export type SessionUser = { id: string; email: string; name: string; role: Role };

export async function requireAuth(): Promise<{ user: SessionUser }> {
  const session = await auth();
  if (!session?.user) {
    throw new UnauthorizedError();
  }
  return { user: session.user as SessionUser };
}

export async function requireRole(...allowed: Role[]) {
  const { user } = await requireAuth();
  if (!allowed.includes(user.role)) {
    throw new ForbiddenError();
  }
  return { user };
}
