/**
 * Database Module: DB Client Connection
 * 
 * หน้าที่: เริ่มต้นการเชื่อมต่อฐานข้อมูล PostgreSQL ผ่าน pg driver และหุ้มด้วย Drizzle ORM
 * - ใช้ Singleton Pattern เพื่อให้ทั้งแอปพลิเคชันใช้งาน Connection Pool ร่วมกัน
 */

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "@/core/config/env";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });
export type DbType = typeof db;
