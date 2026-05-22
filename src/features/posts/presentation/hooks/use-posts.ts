/**
 * Presentation Layer: usePosts Hook
 * 
 * หน้าที่: จัดการ API Requests และ Caching ด้วย React Query สำหรับการทำ CRUD บทความ
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface PostListItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: "DRAFT" | "PUBLISHED";
  authorId: string;
  authorName: string;
  categoryId: string | null;
  categoryName: string | null;
  createdAt: string;
  tags: Tag[];
}

export function usePosts() {
  const queryClient = useQueryClient();

  const postsQuery = useQuery<PostListItem[]>({
    queryKey: ["posts", "dashboard"],
    queryFn: async () => {
      const res = await fetch("/api/posts?dashboard=true");
      if (!res.ok) throw new Error("ไม่สามารถดึงข้อมูลบทความได้");
      const data = await res.json();
      return data.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (payload: {
      title: string;
      slug: string;
      content: string;
      categoryId: string | null;
      tagIds: string[];
    }) => {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "เกิดข้อผิดพลาดในการสร้างบทความ");
      }
      const data = await res.json();
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (payload: {
      id: string;
      title: string;
      slug: string;
      content: string;
      categoryId: string | null;
      tagIds: string[];
    }) => {
      const res = await fetch(`/api/posts/${payload.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "เกิดข้อผิดพลาดในการแก้ไขบทความ");
      }
      const data = await res.json();
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "เกิดข้อผิดพลาดในการลบบทความ");
      }
      return true;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const publishMutation = useMutation({
    mutationFn: async (payload: { id: string; publish: boolean }) => {
      const res = await fetch(`/api/posts/${payload.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publish: payload.publish }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "เกิดข้อผิดพลาดในการเปลี่ยนสถานะการเผยแพร่");
      }
      const data = await res.json();
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return {
    posts: postsQuery.data || [],
    isLoading: postsQuery.isLoading,
    error: postsQuery.error,
    createPost: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    updatePost: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    deletePost: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    publishPost: publishMutation.mutateAsync,
    isPublishing: publishMutation.isPending,
  };
}
