"use client";

import { useState } from "react";
import { useCategories } from "@/features/categories/presentation/hooks/use-categories";
import { Plus, Edit2, Trash2, Loader2 } from "lucide-react";

export default function CategoriesPage() {
  const {
    categories,
    isLoading,
    createCategory,
    isCreating,
    updateCategory,
    isUpdating,
    deleteCategory,
  } = useCategories();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const slugPattern = /^[a-z0-9-]+$/;
    if (!slugPattern.test(slug.trim())) {
      setError("Slug ต้องประกอบด้วยตัวอักษรภาษาอังกฤษพิมพ์เล็ก ตัวเลข หรือเครื่องหมายขีดกลาง (-) เท่านั้น");
      return;
    }

    try {
      if (editingId) {
        await updateCategory({ id: editingId, name, slug });
        setEditingId(null);
      } else {
        await createCategory({ name, slug });
      }
      setName("");
      setSlug("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการดำเนินการ";
      setError(message);
    }
  };

  const handleEdit = (cat: { id: string; name: string; slug: string }) => {
    setError(null);
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug);
  };

  const handleCancel = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setError(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("คุณแน่ใจหรือไม่ว่าต้องการลบหมวดหมู่นี้? บทความที่อยู่ในหมวดหมู่นี้จะถูกย้ายเป็นไม่มีหมวดหมู่")) return;
    try {
      await deleteCategory(id);
    } catch (err) {
      const message = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการลบ";
      alert(message);
    }
  };

  const autoGenerateSlug = (val: string) => {
    setName(val);
    // Convert Thai/English name to basic lower-case alphanumeric-hyphen representation
    const generated = val
      .toLowerCase()
      .trim()
      .replace(/[^a-zA-Z0-9-\s]/g, "")
      .replace(/\s+/g, "-");
    setSlug(generated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">จัดการหมวดหมู่</h1>
        <p className="text-slate-400 text-sm">สร้างและแก้ไขหมวดหมู่สำหรับจัดกลุ่มบทความ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Create / Edit Form */}
        <div className="lg:col-span-1 glass-card rounded-xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">
            {editingId ? "แก้ไขหมวดหมู่" : "เพิ่มหมวดหมู่ใหม่"}
          </h3>

          {error && (
            <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/25 text-rose-400 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                ชื่อหมวดหมู่
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  if (editingId) setName(e.target.value);
                  else autoGenerateSlug(e.target.value);
                }}
                placeholder="เช่น ข่าวสาร, เทคโนโลยี"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Slug (ใช้ใน URL)
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="เช่น news, technology"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm transition-all"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={isCreating || isUpdating}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                {isCreating || isUpdating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : editingId ? (
                  "อัปเดต"
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" /> เพิ่ม
                  </>
                )}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 font-semibold text-xs py-2 px-4 rounded-lg transition-all cursor-pointer"
                >
                  ยกเลิก
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: Categories List */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-2 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
                <span className="text-sm">กำลังโหลดข้อมูล...</span>
              </div>
            ) : categories.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                ยังไม่มีข้อมูลหมวดหมู่
              </div>
            ) : (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-900 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="pb-3 pr-4">ชื่อหมวดหมู่</th>
                    <th className="pb-3 pr-4">Slug</th>
                    <th className="pb-3 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60 text-sm text-slate-300">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-slate-900/10">
                      <td className="py-3.5 pr-4 font-semibold text-white">{cat.name}</td>
                      <td className="py-3.5 pr-4 text-slate-500">/{cat.slug}</td>
                      <td className="py-3.5 text-right flex justify-end gap-2.5">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="p-1.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                          title="แก้ไข"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          className="p-1.5 rounded bg-rose-500/10 border border-rose-500/20 hover:border-rose-500/40 text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                          title="ลบ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
