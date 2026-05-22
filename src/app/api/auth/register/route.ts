import { withApiHandler } from "@/core/api/with-api-handler";
import { ok } from "@/core/api/response";
import { registerSchema } from "@/features/auth/presentation/schemas/auth-schema";
import { makeAuthUseCases } from "@/features/auth/composition";

export const POST = withApiHandler(async (req) => {
  const body = registerSchema.parse(await req.json());
  const { registerUser } = makeAuthUseCases();
  const result = await registerUser.execute(body);
  return ok(result, undefined, 201);
});
