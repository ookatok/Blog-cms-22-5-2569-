/**
 * Presentation/Application Bridge: Auth Composition
 * 
 * หน้าที่: Composition Root สำหรับจัดเตรียม Use Cases ของระบบความปลอดภัย (Register & Login Validation)
 */

import { DrizzleUserRepository } from "../users/infrastructure/repositories/drizzle-user-repository";
import { BcryptPasswordHasher } from "./infrastructure/bcrypt-password-hasher";
import { RegisterUser } from "./application/use-cases/register-user";
import { ValidateLogin } from "./application/use-cases/validate-login";

export function makeAuthUseCases() {
  const usersRepo = new DrizzleUserRepository();
  const passwordHasher = new BcryptPasswordHasher();

  return {
    registerUser: new RegisterUser(usersRepo, passwordHasher),
    validateLogin: new ValidateLogin(usersRepo, passwordHasher),
  };
}
