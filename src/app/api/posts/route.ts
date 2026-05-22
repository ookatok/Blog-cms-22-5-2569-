import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireAuth } from "@/server/auth/guards";
import { createPostSchema, listQuerySchema } from "@/features/posts/presentation/schemas/post-schema";
import { makePostUseCases } from "@/features/posts/composition";

export const GET = withApiHandler(async (req) => {
  const url = new URL(req.url);
  const searchParams = Object.fromEntries(url.searchParams);
  const isDashboard = searchParams.dashboard === "true";

  if (isDashboard) {
    const { user } = await requireAuth();
    const { listAll } = makePostUseCases();
    
    // AUTHORs see their own posts; ADMINs see all posts
    const authorIdFilter = user.role === "AUTHOR" ? user.id : undefined;
    const items = await listAll.execute({ authorId: authorIdFilter });
    return ok(items);
  } else {
    const { page, limit, categoryId, tagId } = listQuerySchema.parse(searchParams);
    const { listPublished } = makePostUseCases();
    const result = await listPublished.execute({ page, limit, categoryId, tagId });
    return ok(result.items, { page, limit, total: result.total });
  }
});

export const POST = withApiHandler(async (req) => {
  const { user } = await requireAuth();
  const body = createPostSchema.parse(await req.json());
  const { createPost } = makePostUseCases();
  const created = await createPost.execute({ ...body, authorId: user.id });
  return ok(created, undefined, 201);
});
