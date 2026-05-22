/**
 * Server Configuration: NextAuth (Auth.js)
 * 
 * หน้าที่: กำหนดค่าการทำงานของระบบ Authentication โดยใช้ NextAuth v5
 * - ใช้ Credentials Provider ในการล็อกอินด้วย Email & Password
 * - เรียกใช้ `ValidateLogin` Use Case จาก Auth Feature เพื่อตรวจสอบสิทธิ์
 * - จัดการ JWT Token และ Session โดยส่งข้อมูลบทบาท (Role) ของผู้ใช้ไปด้วย
 */

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { env } from "@/core/config/env";
import { loginSchema } from "@/features/auth/presentation/schemas/auth-schema";
import { makeAuthUseCases } from "@/features/auth/composition";

// กำหนด Interface เพื่อขยายประเภทข้อมูลของ User ให้มีฟิลด์ `role` โดยไม่ต้องใช้ `any`
interface ExtendedUser {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: "ADMIN" | "AUTHOR";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (raw) => {
        const creds = loginSchema.safeParse(raw);
        if (!creds.success) return null;
        try {
          const user = await makeAuthUseCases().validateLogin.execute(creds.data);
          return user ? {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          } : null;
        } catch {
          // หากรหัสผ่านไม่ถูกต้องหรือเกิด Error ให้คืนค่า null เพื่อปฏิเสธการล็อกอิน
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as ExtendedUser).role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as ExtendedUser).role = token.role as "ADMIN" | "AUTHOR";
      }
      return session;
    },
  },
});

