/**
 * Domain Layer: Tag Entity
 * 
 * หน้าที่: เป็นตัวแทนข้อมูลของ "แท็ก (Tag)" ในระบบธุรกิจ
 * - จัดการ Validation พื้นฐานของแท็ก เช่น ชื่อแท็กห้ามว่างเปล่า
 */

export class Tag {
  private constructor(
    public readonly id: string,
    public name: string,
    public slug: string
  ) {}

  static create(props: { name: string; slug: string }): Tag {
    if (props.name.trim().length < 1) {
      throw new Error("ชื่อแท็กต้องไม่ว่างเปล่า");
    }
    return new Tag(
      crypto.randomUUID(),
      props.name.trim(),
      props.slug.trim().toLowerCase()
    );
  }

  static rehydrate(props: { id: string; name: string; slug: string }): Tag {
    return new Tag(props.id, props.name, props.slug);
  }

  update(props: { name: string; slug: string }) {
    if (props.name.trim().length < 1) {
      throw new Error("ชื่อแท็กต้องไม่ว่างเปล่า");
    }
    this.name = props.name.trim();
    this.slug = props.slug.trim().toLowerCase();
  }
}
