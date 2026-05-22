import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireRole } from "@/server/auth/guards";
import { makeUserUseCases } from "@/features/users/composition";

export const GET = withApiHandler(async () => {
  await requireRole("ADMIN");
  const { listUsers } = makeUserUseCases();
  const list = await listUsers.execute();
  return ok(list);
});
