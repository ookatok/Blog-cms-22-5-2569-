/**
 * Domain Layer: Post Entity
 * 
 * หน้าที่: เป็นตัวแทนข้อมูลของ "บทความ (Post)" ในระบบธุรกิจ (Domain)
 * - มีความบริสุทธิ์ (Pure TypeScript) ห้ามนำเข้า Framework, ORM หรือ Validation Libraries ใดๆ
 * - ควบคุม Business Logic และ Business Rules (เช่น ข้อมูลจำลอง, สถานะร่าง/เผยแพร่)
 * - ใช้ static factory method ในการสร้างอินสแตนซ์ใหม่ (create) หรือเรียกใช้จากข้อมูลที่มีอยู่ (rehydrate)
 */

export type PostStatus = "DRAFT" | "PUBLISHED";

export class Post {
  private constructor(
    public readonly id: string,
    public title: string,
    public slug: string,
    public content: string,
    public status: PostStatus,
    public readonly authorId: string,
    public categoryId: string | null,
    public readonly createdAt: Date
  ) {}

  static create(props: {
    title: string;
    slug: string;
    content: string;
    authorId: string;
    categoryId?: string | null;
  }): Post {
    if (props.title.trim().length < 3) {
      throw new Error("หัวข้อต้องมีความยาวอย่างน้อย 3 ตัวอักษร");
    }
    return new Post(
      crypto.randomUUID(),
      props.title.trim(),
      props.slug.trim().toLowerCase(),
      props.content,
      "DRAFT",
      props.authorId,
      props.categoryId ?? null,
      new Date()
    );
  }

  static rehydrate(props: {
    id: string;
    title: string;
    slug: string;
    content: string;
    status: PostStatus;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
  }): Post {
    return new Post(
      props.id,
      props.title,
      props.slug,
      props.content,
      props.status,
      props.authorId,
      props.categoryId,
      props.createdAt
    );
  }

  update(props: {
    title: string;
    slug: string;
    content: string;
    categoryId?: string | null;
  }) {
    if (props.title.trim().length < 3) {
      throw new Error("หัวข้อต้องมีความยาวอย่างน้อย 3 ตัวอักษร");
    }
    this.title = props.title.trim();
    this.slug = props.slug.trim().toLowerCase();
    this.content = props.content;
    this.categoryId = props.categoryId ?? null;
  }

  publish() {
    if (!this.content.trim() || this.content === "<p></p>") {
      throw new Error("ห้ามเผยแพร่บทความที่ไม่มีเนื้อหา");
    }
    this.status = "PUBLISHED";
  }

  draft() {
    this.status = "DRAFT";
  }
}
