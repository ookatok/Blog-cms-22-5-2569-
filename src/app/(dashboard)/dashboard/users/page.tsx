"use client";

import { useUsers } from "@/features/users/presentation/hooks/use-users";
import { Loader2, Shield, User as UserIcon } from "lucide-react";
import { useSession } from "next-auth/react";

export default function UsersPage() {
  const { data: session } = useSession();
  const { users, isLoading, changeRole, isChangingRole } = useUsers();

  const handleRoleChange = async (userId: string, newRole: "ADMIN" | "AUTHOR") => {
    if (userId === session?.user?.id) {
      if (!confirm("คุณกำลังจะเปลี่ยนบทบาทของตัวเอง การดำเนินการนี้อาจทำให้คุณสูญเสียสิทธิ์ในการเข้าถึงหน้านี้ในทันที ยืนยันหรือไม่?")) {
        return;
      }
    } else {
      if (!confirm(`ยืนยันการเปลี่ยนบทบาทเป็น ${newRole}?`)) return;
    }

    try {
      await changeRole({ id: userId, role: newRole });
    } catch (err) {
      const message = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการเปลี่ยนบทบาท";
      alert(message);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateStr));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">จัดการสิทธิ์ผู้ใช้งาน</h1>
        <p className="text-slate-400 text-sm">ดูรายชื่อผู้ใช้งานระบบและจัดการระดับสิทธิ์ (ADMIN / AUTHOR)</p>
      </div>

      <div className="glass-card rounded-xl p-6">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
              <span className="text-sm">กำลังโหลดข้อมูล...</span>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              ไม่พบข้อมูลผู้ใช้งาน
            </div>
          ) : (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-900 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="pb-3 pr-4">ผู้ใช้งาน</th>
                  <th className="pb-3 pr-4">อีเมล</th>
                  <th className="pb-3 pr-4">วันที่สมัคร</th>
                  <th className="pb-3 pr-4">ระดับสิทธิ์</th>
                  <th className="pb-3 text-right">สลับสิทธิ์</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60 text-sm text-slate-300">
                {users.map((user) => {
                  const isSelf = user.id === session?.user?.id;
                  const isAdmin = user.role === "ADMIN";

                  return (
                    <tr key={user.id} className="hover:bg-slate-900/10">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="font-semibold text-white">
                              {user.name}
                            </span>
                            {isSelf && (
                              <span className="ml-2 text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-500/25">
                                ตัวคุณ
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 text-slate-400">{user.email}</td>
                      <td className="py-3.5 pr-4 text-slate-500">{formatDate(user.createdAt)}</td>
                      <td className="py-3.5 pr-4">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isAdmin 
                            ? "bg-amber-500/15 text-amber-400 border border-amber-500/20" 
                            : "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                        }`}>
                          {isAdmin ? (
                            <Shield className="w-3 h-3" />
                          ) : (
                            <UserIcon className="w-3 h-3" />
                          )}
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <select
                          value={user.role}
                          disabled={isChangingRole}
                          onChange={(e) => handleRoleChange(user.id, e.target.value as "ADMIN" | "AUTHOR")}
                          className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-slate-200 text-xs font-medium focus:outline-none focus:border-indigo-500 cursor-pointer"
                        >
                          <option value="AUTHOR">AUTHOR</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
