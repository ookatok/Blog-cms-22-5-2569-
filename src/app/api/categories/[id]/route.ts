import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireRole } from "@/server/auth/guards";
import { categorySchema } from "@/features/categories/presentation/schemas/category-schema";
import { makeCategoryUseCases } from "@/features/categories/composition";

export const PUT = withApiHandler(async (req, ctx) => {
  await requireRole("ADMIN");
  const { id } = (await ctx.params) as { id: string };
  const body = categorySchema.parse(await req.json());
  const { updateCategory } = makeCategoryUseCases();
  const result = await updateCategory.execute({ id, ...body });
  return ok(result);
});

export const DELETE = withApiHandler(async (req, ctx) => {
  await requireRole("ADMIN");
  const { id } = (await ctx.params) as { id: string };
  const { deleteCategory } = makeCategoryUseCases();
  await deleteCategory.execute(id);
  return ok({ success: true });
});
