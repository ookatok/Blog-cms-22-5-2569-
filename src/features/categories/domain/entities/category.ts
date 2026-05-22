/**
 * Domain Layer: Category Entity
 * 
 * หน้าที่: เป็นตัวแทนข้อมูลของ "หมวดหมู่ (Category)" ในระบบธุรกิจ (Domain)
 * - ควบคุม Business Logic และ Business Rules (เช่น ตรวจสอบความยาวชื่อหมวดหมู่)
 * - มีความบริสุทธิ์ (Pure TypeScript) ห้ามนำเข้า Framework, ORM หรือ Validation Libraries ใดๆ
 */

export class Category {
  private constructor(
    public readonly id: string,
    public name: string,
    public slug: string
  ) {}

  static create(props: { name: string; slug: string }): Category {
    if (props.name.trim().length < 2) {
      throw new Error("ชื่อหมวดหมู่ต้องมีความยาวอย่างน้อย 2 ตัวอักษร");
    }
    return new Category(
      crypto.randomUUID(),
      props.name.trim(),
      props.slug.trim().toLowerCase()
    );
  }

  static rehydrate(props: { id: string; name: string; slug: string }): Category {
    return new Category(props.id, props.name, props.slug);
  }

  update(props: { name: string; slug: string }) {
    if (props.name.trim().length < 2) {
      throw new Error("ชื่อหมวดหมู่ต้องมีความยาวอย่างน้อย 2 ตัวอักษร");
    }
    this.name = props.name.trim();
    this.slug = props.slug.trim().toLowerCase();
  }
}
