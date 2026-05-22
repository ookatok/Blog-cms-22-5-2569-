/**
 * Infrastructure Layer: BcryptPasswordHasher
 * 
 * หน้าที่: ทำงานจริงในการทำ Hash และตรวจสอบรหัสผ่านโดยใช้ไลบรารี bcrypt (cost = 10)
 */

import bcrypt from "bcrypt";
import type { PasswordHasher } from "../domain/repositories/password-hasher";

const SALT_ROUNDS = 12;

export class BcryptPasswordHasher implements PasswordHasher {
  async hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, SALT_ROUNDS);
  }

  async verify(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}
