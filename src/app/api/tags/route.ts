import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireRole } from "@/server/auth/guards";
import { tagSchema } from "@/features/tags/presentation/schemas/tag-schema";
import { makeTagUseCases } from "@/features/tags/composition";

export const GET = withApiHandler(async () => {
  const { listTags } = makeTagUseCases();
  const tags = await listTags.execute();
  return ok(tags);
});

export const POST = withApiHandler(async (req) => {
  await requireRole("ADMIN");
  const body = tagSchema.parse(await req.json());
  const { createTag } = makeTagUseCases();
  const created = await createTag.execute(body);
  return ok(created, undefined, 201);
});
