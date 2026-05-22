import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireRole } from "@/server/auth/guards";
import { tagSchema } from "@/features/tags/presentation/schemas/tag-schema";
import { makeTagUseCases } from "@/features/tags/composition";

export const PUT = withApiHandler(async (req, ctx) => {
  await requireRole("ADMIN");
  const { id } = (await ctx.params) as { id: string };
  const body = tagSchema.parse(await req.json());
  const { updateTag } = makeTagUseCases();
  const result = await updateTag.execute({ id, ...body });
  return ok(result);
});

export const DELETE = withApiHandler(async (req, ctx) => {
  await requireRole("ADMIN");
  const { id } = (await ctx.params) as { id: string };
  const { deleteTag } = makeTagUseCases();
  await deleteTag.execute(id);
  return ok({ success: true });
});
