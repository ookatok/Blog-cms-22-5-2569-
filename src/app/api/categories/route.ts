import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { requireRole } from "@/server/auth/guards";
import { categorySchema } from "@/features/categories/presentation/schemas/category-schema";
import { makeCategoryUseCases } from "@/features/categories/composition";

export const GET = withApiHandler(async () => {
  const { listCategories } = makeCategoryUseCases();
  const categories = await listCategories.execute();
  return ok(categories);
});

export const POST = withApiHandler(async (req) => {
  await requireRole("ADMIN");
  const body = categorySchema.parse(await req.json());
  const { createCategory } = makeCategoryUseCases();
  const created = await createCategory.execute(body);
  return ok(created, undefined, 201);
});
