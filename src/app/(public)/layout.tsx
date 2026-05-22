import Link from "next/link";
import { auth } from "@/server/auth";
import { BookOpen, LayoutDashboard } from "lucide-react";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex-1 flex flex-col bg-[#090b0d] text-slate-100 relative">
      {/* Dynamic glowing background blobs */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] rounded-full bg-pink-500/5 blur-[150px] pointer-events-none"></div>

      {/* Glass Header Navbar */}
      <header className="sticky top-0 z-50 glass border-b border-slate-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Aether<span className="gradient-text">Blog</span>
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link href="/" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              หน้าแรก
            </Link>

            {session?.user ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 hover:text-white transition-all text-xs font-semibold px-4 py-2 rounded-lg"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  แดชบอร์ด
                </Link>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400">
                    {session.user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-medium text-slate-300 hidden md:inline">
                    {session.user.name}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-slate-300 hover:text-white transition-colors text-xs font-semibold px-3 py-2"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="gradient-bg hover:opacity-95 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all"
                >
                  สมัครสมาชิก
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-950 py-8 px-6 text-center text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 AetherBlog. Clean Architecture Edition. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">เงื่อนไขการใช้งาน</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">นโยบายความเป็นส่วนตัว</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
