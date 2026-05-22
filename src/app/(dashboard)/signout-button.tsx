"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="w-full flex items-center gap-3 text-sm text-slate-500 hover:text-rose-400 transition-colors py-2 px-1 cursor-pointer font-medium"
    >
      <LogOut className="w-4 h-4" />
      <span>ออกจากระบบ</span>
    </button>
  );
}
