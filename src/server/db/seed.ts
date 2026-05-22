/**
 * Database Module: Seeding Script
 * 
 * หน้าที่: เตรียมข้อมูลเริ่มต้น (Seed) ให้กับฐานข้อมูล เช่น สร้างข้อมูล Admin และ Author เริ่มต้น
 * - ใช้รันผ่านคำสั่ง npx เพื่อเซ็ตอัพ DB ในการรันครั้งแรก
 */

import "dotenv/config";
import { db } from "./index";
import { users, categories, tags } from "./schema";
import { BcryptPasswordHasher } from "@/features/auth/infrastructure/bcrypt-password-hasher";

async function main() {
  console.log("🌱 Starting database seeding...");

  const hasher = new BcryptPasswordHasher();

  // 1. Seed Users
  const adminEmail = "admin@blog.com";
  const authorEmail = "author@blog.com";

  // Check if admin already exists
  const existingAdmin = await db.query.users.findFirst({
    where: (u, { eq }) => eq(u.email, adminEmail),
  });

  if (!existingAdmin) {
    const adminPasswordHash = await hasher.hash("password123");
    await db.insert(users).values({
      id: crypto.randomUUID(),
      email: adminEmail,
      name: "System Admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    });
    console.log("✅ Seeded admin user: admin@blog.com / password123");
  } else {
    console.log("ℹ️ Admin user already exists");
  }

  // Check if author already exists
  const existingAuthor = await db.query.users.findFirst({
    where: (u, { eq }) => eq(u.email, authorEmail),
  });

  if (!existingAuthor) {
    const authorPasswordHash = await hasher.hash("password123");
    await db.insert(users).values({
      id: crypto.randomUUID(),
      email: authorEmail,
      name: "Jane Author",
      passwordHash: authorPasswordHash,
      role: "AUTHOR",
    });
    console.log("✅ Seeded author user: author@blog.com / password123");
  } else {
    console.log("ℹ️ Author user already exists");
  }

  // 2. Seed default Categories
  const defaultCategories = [
    { name: "Technology", slug: "technology" },
    { name: "Lifestyle", slug: "lifestyle" },
    { name: "Education", slug: "education" },
  ];

  for (const cat of defaultCategories) {
    const existing = await db.query.categories.findFirst({
      where: (c, { eq }) => eq(c.slug, cat.slug),
    });
    if (!existing) {
      await db.insert(categories).values({
        id: crypto.randomUUID(),
        name: cat.name,
        slug: cat.slug,
      });
      console.log(`✅ Seeded category: ${cat.name}`);
    }
  }

  // 3. Seed default Tags
  const defaultTags = [
    { name: "Next.js", slug: "nextjs" },
    { name: "React", slug: "react" },
    { name: "Web Development", slug: "web-dev" },
  ];

  for (const t of defaultTags) {
    const existing = await db.query.tags.findFirst({
      where: (tg, { eq }) => eq(tg.slug, t.slug),
    });
    if (!existing) {
      await db.insert(tags).values({
        id: crypto.randomUUID(),
        name: t.name,
        slug: t.slug,
      });
      console.log(`✅ Seeded tag: ${t.name}`);
    }
  }

  console.log("🌿 Seeding completed successfully!");
}

main()
  .catch((err) => {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  })
  .then(() => {
    process.exit(0);
  });
