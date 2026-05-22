import { notFound } from "next/navigation";
import Link from "next/link";
import { makePostUseCases } from "@/features/posts/composition";
import { Calendar, ArrowLeft, Tag } from "lucide-react";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PostReaderPage({ params }: PostPageProps) {
  const { slug } = await params;
  const { getBySlug } = makePostUseCases();

  let post;
  try {
    post = await getBySlug.execute(slug);
  } catch (err: unknown) {
    if (
      err && 
      typeof err === "object" && 
      "statusCode" in err && 
      (err as { statusCode: number }).statusCode === 404
    ) {
      notFound();
    }
    throw err;
  }

  // If the post is not published, hide it from public readers
  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  };

  return (
    <article className="max-w-3xl mx-auto space-y-8 py-6">
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        ย้อนกลับไปหน้าแรก
      </Link>

      {/* Article Header info */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {post.categoryName && (
            <span className="text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/35 px-3 py-1 rounded-md">
              {post.categoryName}
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 pt-4 border-y border-slate-900 py-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">
              {post.authorName.charAt(0).toUpperCase()}
            </div>
            <span className="font-medium text-slate-300">{post.authorName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
      </header>

      {/* Article Body Content */}
      <div 
        className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-6 text-base md:text-lg focus:outline-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags footer */}
      {post.tags && post.tags.length > 0 && (
        <div className="pt-8 border-t border-slate-900 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-pink-400" />
            แท็กที่เกี่ยวข้อง
          </h4>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t.id}
                className="bg-slate-900/60 text-slate-400 border border-slate-800 text-xs px-3 py-1 rounded-full font-medium"
              >
                #{t.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
