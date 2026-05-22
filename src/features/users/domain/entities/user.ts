/**
 * Domain Layer: User Entity
 * 
 * หน้าที่: ตัวแทนข้อมูล "ผู้ใช้งาน (User)" ในระบบธุรกิจ
 * - ตรวจสอบความถูกต้องของอีเมล ชื่อเล่น และจัดการการเปลี่ยนบทบาท (Role: ADMIN / AUTHOR)
 */

export type UserRole = "ADMIN" | "AUTHOR";

export class User {
  private constructor(
    public readonly id: string,
    public email: string,
    public name: string,
    public passwordHash: string,
    public role: UserRole,
    public readonly createdAt: Date
  ) {}

  static create(props: {
    email: string;
    name: string;
    passwordHash: string;
    role?: UserRole;
  }): User {
    if (!props.email.includes("@")) {
      throw new Error("อีเมลไม่ถูกต้อง");
    }
    if (props.name.trim().length < 2) {
      throw new Error("ชื่อสั้นเกินไป");
    }
    return new User(
      crypto.randomUUID(),
      props.email.toLowerCase().trim(),
      props.name.trim(),
      props.passwordHash,
      props.role ?? "AUTHOR",
      new Date()
    );
  }

  static rehydrate(props: {
    id: string;
    email: string;
    name: string;
    passwordHash: string;
    role: UserRole;
    createdAt: Date;
  }): User {
    return new User(
      props.id,
      props.email,
      props.name,
      props.passwordHash,
      props.role,
      props.createdAt
    );
  }

  changeRole(newRole: UserRole) {
    this.role = newRole;
  }
}
