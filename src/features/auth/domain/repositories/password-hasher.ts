/**
 * Domain Layer: PasswordHasher Interface
 * 
 * หน้าที่: กำหนดสัญญาสำหรับการทำ Hash รหัสผ่าน และการตรวจสอบรหัสผ่าน
 * - ประกาศเป็น Interface เพื่อไม่ให้ Domain ผูกติดกับอัลกอริทึมหรือไลบรารีภายนอก (เช่น bcrypt, argon2)
 */

export interface PasswordHasher {
  hash(plain: string): Promise<string>;
  verify(plain: string, hash: string): Promise<boolean>;
}
