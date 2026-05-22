import { z } from "zod";
import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireAuth } from "@/server/auth/guards";
import { updatePostSchema } from "@/features/posts/presentation/schemas/post-schema";
import { makePostUseCases } from "@/features/posts/composition";

export const GET = withApiHandler(async (req, ctx) => {
  await requireAuth();
  const { id } = (await ctx.params) as { id: string };
  const { getById } = makePostUseCases();
  const post = await getById.execute(id);
  return ok(post);
});

export const PUT = withApiHandler(async (req, ctx) => {
  const { user } = await requireAuth();
  const { id } = (await ctx.params) as { id: string };
  const body = updatePostSchema.parse({
    ...(await req.json()),
    id,
  });
  const { updatePost } = makePostUseCases();
  const result = await updatePost.execute({
    ...body,
    actor: { id: user.id, role: user.role },
  });
  return ok(result);
});

export const DELETE = withApiHandler(async (req, ctx) => {
  const { user } = await requireAuth();
  const { id } = (await ctx.params) as { id: string };
  const { deletePost } = makePostUseCases();
  await deletePost.execute({
    postId: id,
    actor: { id: user.id, role: user.role },
  });
  return ok({ success: true });
});

export const PATCH = withApiHandler(async (req, ctx) => {
  const { user } = await requireAuth();
  const { id } = (await ctx.params) as { id: string };
  const { publish } = z.object({ publish: z.boolean() }).parse(await req.json());
  const { publishPost } = makePostUseCases();
  const result = await publishPost.execute({
    postId: id,
    publish,
    actor: { id: user.id, role: user.role },
  });
  return ok(result);
});
