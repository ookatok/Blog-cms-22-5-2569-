import Link from "next/link";
import { makePostUseCases } from "@/features/posts/composition";
import { makeCategoryUseCases } from "@/features/categories/composition";
import { makeTagUseCases } from "@/features/tags/composition";
import { Calendar, User, Tag as TagIcon, ChevronLeft, ChevronRight, Layers } from "lucide-react";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    categoryId?: string;
    tagId?: string;
  }>;
}

export default async function BlogIndexPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10));
  const categoryId = params.categoryId || undefined;
  const tagId = params.tagId || undefined;
  const limit = 6;

  // Execute use cases directly inside RSC
  const { listPublished } = makePostUseCases();
  const { listCategories } = makeCategoryUseCases();
  const { listTags } = makeTagUseCases();

  const [postsResult, categoriesList, tagsList] = await Promise.all([
    listPublished.execute({ page, limit, categoryId, tagId }),
    listCategories.execute(),
    listTags.execute(),
  ]);

  const totalPages = Math.ceil(postsResult.total / limit);

  // Helper to build URL for search params
  const getFilterUrl = (opts: { page?: number; categoryId?: string | null; tagId?: string | null }) => {
    const search = new URLSearchParams();
    
    // Page
    const p = opts.page !== undefined ? opts.page : page;
    if (p > 1) search.set("page", p.toString());

    // Category
    const cat = opts.categoryId !== undefined ? opts.categoryId : categoryId;
    if (cat) search.set("categoryId", cat);

    // Tag
    const tg = opts.tagId !== undefined ? opts.tagId : tagId;
    if (tg) search.set("tagId", tg);

    const query = search.toString();
    return query ? `/?${query}` : "/";
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  };

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-16 space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
          แบ่งปันความรู้และความคิดสร้างสรรค์
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          บทความและเนื้อหาคุณภาพเกี่ยวกับเทคโนโลยี การออกแบบ และการพัฒนาเว็บแอปพลิเคชันจากเหล่านักเขียนของเรา
        </p>
      </section>

      {/* Main Grid: Filters + Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-6">
          {/* Categories card */}
          <div className="glass-card rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              หมวดหมู่บทความ
            </h3>
            <div className="flex flex-col gap-2">
              <Link
                href={getFilterUrl({ categoryId: null, page: 1 })}
                className={`text-sm px-3 py-2 rounded-lg transition-colors font-medium ${
                  !categoryId
                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/35"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/60"
                }`}
              >
                ทั้งหมด
              </Link>
              {categoriesList.map((cat) => (
                <Link
                  key={cat.id}
                  href={getFilterUrl({ categoryId: cat.id, page: 1 })}
                  className={`text-sm px-3 py-2 rounded-lg transition-colors flex justify-between items-center font-medium ${
                    categoryId === cat.id
                      ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/35"
                      : "text-slate-400 hover:text-white hover:bg-slate-900/60"
                  }`}
                >
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Tags Cloud Card */}
          <div className="glass-card rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <TagIcon className="w-4 h-4 text-pink-400" />
              แท็กยอดนิยม
            </h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href={getFilterUrl({ tagId: null, page: 1 })}
                className={`text-xs px-2.5 py-1.5 rounded-full transition-colors border font-medium ${
                  !tagId
                    ? "bg-pink-500/20 text-pink-300 border-pink-500/30"
                    : "bg-slate-900/40 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                }`}
              >
                ทั้งหมด
              </Link>
              {tagsList.map((tag) => (
                <Link
                  key={tag.id}
                  href={getFilterUrl({ tagId: tag.id, page: 1 })}
                  className={`text-xs px-2.5 py-1.5 rounded-full transition-colors border font-medium ${
                    tagId === tag.id
                      ? "bg-pink-500/20 text-pink-300 border-pink-500/30"
                      : "bg-slate-900/40 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                  }`}
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Feed Posts */}
        <div className="lg:col-span-3 space-y-8">
          
          {postsResult.items.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center space-y-3">
              <p className="text-slate-400 text-lg">ไม่พบบทความที่ต้องการค้นหา</p>
              <p className="text-slate-600 text-sm">ลองเปลี่ยนหมวดหมู่หรือล้างตัวกรองเพื่อดูบทความอื่นๆ</p>
              {(categoryId || tagId) && (
                <Link
                  href="/"
                  className="inline-block mt-4 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg transition-all"
                >
                  ล้างตัวกรองทั้งหมด
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {postsResult.items.map((post) => (
                <article key={post.id} className="glass-card rounded-2xl overflow-hidden flex flex-col group h-full">
                  {/* Fake Cover Thumbnail */}
                  <div className="aspect-video w-full bg-slate-900 flex items-center justify-center relative overflow-hidden border-b border-slate-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10"></div>
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-500">📝</span>
                    {post.categoryName && (
                      <span className="absolute top-4 left-4 z-20 text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2.5 py-1 rounded-md">
                        {post.categoryName}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Link href={`/blog/${post.slug}`}>
                        <h2 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                          {post.title}
                        </h2>
                      </Link>
                      <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">
                        {post.content.replace(/<[^>]*>/g, "")}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-900/60">
                      {/* Tags in card */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {post.tags.map((t) => (
                            <span key={t.id} className="text-[11px] font-medium text-slate-500">
                              #{t.name}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Author + Date metadata */}
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-slate-600" />
                          <span>{post.authorName}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-600" />
                          <span>{formatDate(post.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-6">
              {page > 1 ? (
                <Link
                  href={getFilterUrl({ page: page - 1 })}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Link>
              ) : (
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/30 border border-slate-800/30 text-slate-600 cursor-not-allowed">
                  <ChevronLeft className="w-5 h-5" />
                </span>
              )}

              <span className="text-slate-400 text-sm font-medium">
                หน้า {page} จาก {totalPages}
              </span>

              {page < totalPages ? (
                <Link
                  href={getFilterUrl({ page: page + 1 })}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </Link>
              ) : (
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/30 border border-slate-800/30 text-slate-600 cursor-not-allowed">
                  <ChevronRight className="w-5 h-5" />
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
