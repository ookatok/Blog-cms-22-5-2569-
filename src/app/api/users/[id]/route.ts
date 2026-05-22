import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireRole } from "@/server/auth/guards";
import { changeRoleSchema } from "@/features/users/presentation/schemas/user-schema";
import { makeUserUseCases } from "@/features/users/composition";

export const PATCH = withApiHandler(async (req, ctx) => {
  const { user: actor } = await requireRole("ADMIN");
  const { id } = (await ctx.params) as { id: string };
  const body = changeRoleSchema.parse(await req.json());
  const { changeUserRole } = makeUserUseCases();
  const updated = await changeUserRole.execute({
    userId: id,
    newRole: body.role,
    actor: { id: actor.id, role: actor.role },
  });
  return ok(updated);
});
