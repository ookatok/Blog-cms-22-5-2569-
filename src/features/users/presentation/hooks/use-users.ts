/**
 * Presentation Layer: useUsers Hook
 * 
 * หน้าที่: React Query hook สำหรับเรียกดูและอัปเดตบทบาทผู้ใช้ทางฝั่ง Frontend
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "AUTHOR";
  createdAt: string;
}

export function useUsers() {
  const queryClient = useQueryClient();

  const usersQuery = useQuery<UserItem[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("/api/users");
      if (!res.ok) throw new Error("ไม่สามารถดึงข้อมูลผู้ใช้ได้");
      const data = await res.json();
      return data.data;
    },
  });

  const changeRoleMutation = useMutation({
    mutationFn: async (payload: { id: string; role: "ADMIN" | "AUTHOR" }) => {
      const res = await fetch(`/api/users/${payload.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: payload.role }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "เกิดข้อผิดพลาดในการเปลี่ยนบทบาท");
      }
      const data = await res.json();
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    users: usersQuery.data || [],
    isLoading: usersQuery.isLoading,
    error: usersQuery.error,
    changeRole: changeRoleMutation.mutateAsync,
    isChangingRole: changeRoleMutation.isPending,
  };
}
