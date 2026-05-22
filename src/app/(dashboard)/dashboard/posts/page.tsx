"use client";

import { useState } from "react";
import { usePosts, PostListItem } from "@/features/posts/presentation/hooks/use-posts";
import { useCategories } from "@/features/categories/presentation/hooks/use-categories";
import { useTags } from "@/features/tags/presentation/hooks/use-tags";
import { TiptapEditor } from "@/components/ui/tiptap-editor";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Loader2, 
  Eye, 
  Globe, 
  FileEdit, 
  Calendar, 
  User, 
  X 
} from "lucide-react";

export default function PostsPage() {
  const {
    posts,
    isLoading,
    createPost,
    isCreating,
    updatePost,
    isUpdating,
    deletePost,
    publishPost,
  } = usePosts();

  const { categories } = useCategories();
  const { tags } = useTags();

  // Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  
  const [error, setError] = useState<string | null>(null);

  const openCreateModal = () => {
    setError(null);
    setEditingPostId(null);
    setTitle("");
    setSlug("");
    setContent("");
    setCategoryId("");
    setSelectedTagIds([]);
    setIsOpen(true);
  };

  const openEditModal = (post: PostListItem) => {
    setError(null);
    setEditingPostId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setContent(post.content);
    setCategoryId(post.categoryId || "");
    setSelectedTagIds(post.tags?.map((t) => t.id) || []);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleTagToggle = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const slugPattern = /^[a-z0-9-]+$/;
    if (!slug.trim()) {
      setError("กรุณากรอก slug");
      return;
    }
    if (!slugPattern.test(slug.trim())) {
      setError("Slug ต้องประกอบด้วยตัวอักษรภาษาอังกฤษพิมพ์เล็ก ตัวเลข หรือเครื่องหมายขีดกลาง (-) เท่านั้น");
      return;
    }

    const payload = {
      title,
      slug,
      content,
      categoryId: categoryId || null,
      tagIds: selectedTagIds,
    };

    try {
      if (editingPostId) {
        await updatePost({ id: editingPostId, ...payload });
      } else {
        await createPost(payload);
      }
      closeModal();
    } catch (err) {
      const message = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการบันทึกบทความ";
      setError(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("คุณแน่ใจหรือไม่ว่าต้องการลบบทความนี้?")) return;
    try {
      await deletePost(id);
    } catch (err) {
      const message = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการลบ";
      alert(message);
    }
  };

  const handleTogglePublish = async (id: string, currentStatus: "DRAFT" | "PUBLISHED") => {
    const nextStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const phrase = nextStatus === "PUBLISHED" ? "เผยแพร่บทความนี้?" : "เปลี่ยนบทความเป็นฉบับร่าง?";
    if (!confirm(`คุณต้องการ${phrase}`)) return;

    try {
      await publishPost({ id, publish: nextStatus === "PUBLISHED" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการเปลี่ยนสถานะการเผยแพร่";
      alert(message);
    }
  };

  const autoGenerateSlug = (val: string) => {
    setTitle(val);
    const generated = val
      .toLowerCase()
      .trim()
      .replace(/[^a-zA-Z0-9-\s]/g, "")
      .replace(/\s+/g, "-");
    setSlug(generated);
  };

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(dateStr));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">จัดการบทความ</h1>
          <p className="text-slate-400 text-sm">เขียน เผยแพร่ และจัดการบทความทั้งหมดของคุณ</p>
        </div>
        <button
          onClick={openCreateModal}
          className="gradient-bg hover:opacity-90 active:scale-[0.98] text-white py-2.5 px-4 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-500/20 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> เขียนบทความใหม่
        </button>
      </div>

      {/* Posts List */}
      <div className="glass-card rounded-xl p-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-2 text-slate-500">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
            <span className="text-sm">กำลังโหลดข้อมูลบทความ...</span>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 text-slate-500 space-y-4">
            <p className="text-sm">ยังไม่มีบทความในระบบ</p>
            <button
              onClick={openCreateModal}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
            >
              เริ่มต้นเขียนบทความแรกที่นี่
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-900 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="pb-3 pr-4">หัวข้อบทความ</th>
                  <th className="pb-3 pr-4 hidden md:table-cell">ผู้เขียน</th>
                  <th className="pb-3 pr-4 hidden sm:table-cell">หมวดหมู่</th>
                  <th className="pb-3 pr-4">สถานะ</th>
                  <th className="pb-3 pr-4 hidden lg:table-cell">วันที่สร้าง</th>
                  <th className="pb-3 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60 text-sm text-slate-300">
                {posts.map((post) => {
                  const isPublished = post.status === "PUBLISHED";
                  return (
                    <tr key={post.id} className="hover:bg-slate-900/10">
                      <td className="py-4 pr-4 max-w-[280px]">
                        <div className="space-y-1">
                          <span className="font-semibold text-white block truncate">
                            {post.title}
                          </span>
                          <span className="text-xs text-slate-500 block truncate">
                            /{post.slug}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 pr-4 hidden md:table-cell text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-slate-600" />
                          <span>{post.authorName}</span>
                        </div>
                      </td>
                      <td className="py-4 pr-4 hidden sm:table-cell">
                        {post.categoryName ? (
                          <span className="text-xs bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded">
                            {post.categoryName}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-600 italic">ไม่มีหมวดหมู่</span>
                        )}
                      </td>
                      <td className="py-4 pr-4">
                        <button
                          onClick={() => handleTogglePublish(post.id, post.status)}
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                            isPublished
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/20"
                              : "bg-slate-900 text-slate-500 border-slate-800 hover:bg-slate-800"
                          }`}
                        >
                          {isPublished ? (
                            <>
                              <Globe className="w-3 h-3" /> PUBLISHED
                            </>
                          ) : (
                            <>
                              <FileEdit className="w-3 h-3" /> DRAFT
                            </>
                          )}
                        </button>
                      </td>
                      <td className="py-4 pr-4 hidden lg:table-cell text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-600" />
                          <span>{formatDate(post.createdAt)}</span>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex justify-end gap-2">
                          {isPublished && (
                            <a
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
                              title="ดูบทความสาธารณะ"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            onClick={() => openEditModal(post)}
                            className="p-1.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                            title="แก้ไขบทความ"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(post.id)}
                            className="p-1.5 rounded bg-rose-500/10 border border-rose-500/20 hover:border-rose-500/40 text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                            title="ลบบทความ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Editor Overlay Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-4xl bg-[#0c0e12] border border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white">
                {editingPostId ? "แก้ไขบทความ" : "เขียนบทความใหม่"}
              </h2>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-900 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {error && (
                <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/25 text-rose-400 rounded-lg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} id="post-form" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Title field */}
                  <div>
                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      หัวข้อบทความ
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => {
                        if (editingPostId) setTitle(e.target.value);
                        else autoGenerateSlug(e.target.value);
                      }}
                      placeholder="กรอกชื่อหัวข้อที่นี่..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-sm transition-all"
                    />
                  </div>

                  {/* Slug field */}
                  <div>
                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      Slug URL
                    </label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="เช่น my-first-post"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Category Selection */}
                  <div className="md:col-span-1">
                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      หมวดหมู่
                    </label>
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-indigo-500 text-sm transition-all cursor-pointer"
                    >
                      <option value="">-- เลือกหมวดหมู่ --</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tags Selection */}
                  <div className="md:col-span-2">
                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      แท็กบทความ
                    </label>
                    <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto p-2 border border-slate-800 rounded-lg bg-slate-950/20">
                      {tags.length === 0 ? (
                        <span className="text-xs text-slate-600 italic">ไม่มีข้อมูลแท็ก</span>
                      ) : (
                        tags.map((tag) => {
                          const isSelected = selectedTagIds.includes(tag.id);
                          return (
                            <button
                              key={tag.id}
                              type="button"
                              onClick={() => handleTagToggle(tag.id)}
                              className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-pink-500/20 text-pink-300 border-pink-500/35"
                                  : "bg-slate-950/40 text-slate-500 border-slate-800 hover:text-slate-400 hover:border-slate-700"
                              }`}
                            >
                              #{tag.name}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                {/* Editor Content Area */}
                <div>
                  <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    เนื้อหาบทความ
                  </label>
                  <TiptapEditor content={content} onChange={setContent} />
                </div>
              </form>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-800 bg-[#0c0e12] flex items-center justify-end gap-3 rounded-b-2xl">
              <button
                type="button"
                onClick={closeModal}
                className="bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white font-semibold text-xs py-2 px-4 rounded-lg transition-all cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                form="post-form"
                disabled={isCreating || isUpdating}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2 px-6 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-500/25"
              >
                {isCreating || isUpdating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  "บันทึกบทความ"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
