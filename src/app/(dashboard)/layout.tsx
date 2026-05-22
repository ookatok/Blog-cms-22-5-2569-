import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAuth } from "@/server/auth/guards";
import { 
  FileText, 
  Layers, 
  Tag as TagIcon, 
  Users, 
  BookOpen, 
  ChevronRight 
} from "lucide-react";
import { SignOutButton } from "./signout-button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user;
  try {
    const res = await requireAuth();
    user = res.user;
  } catch {
    redirect("/login");
  }

  const isAdmin = user.role === "ADMIN";

  const navigation = [
    { name: "บทความ", href: "/dashboard/posts", icon: FileText, show: true },
    { name: "หมวดหมู่", href: "/dashboard/categories", icon: Layers, show: isAdmin },
    { name: "แท็ก", href: "/dashboard/tags", icon: TagIcon, show: isAdmin },
    { name: "จัดการผู้ใช้", href: "/dashboard/users", icon: Users, show: isAdmin },
  ];

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-[#08090b] text-slate-100 min-h-screen">
      {/* Sidebar Panel */}
      <aside className="w-full md:w-64 bg-[#0c0e12] border-b md:border-b-0 md:border-r border-slate-900 flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Aether<span className="gradient-text">Blog</span>
            </span>
          </Link>

          {/* User Profile Summary */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-900 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/20 border border-indigo-500/35 flex items-center justify-center text-sm font-bold text-indigo-400">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-200 truncate">{user.name}</p>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                isAdmin ? "bg-amber-500/10 text-amber-400 border border-amber-500/25" : "bg-blue-500/10 text-blue-400 border border-blue-500/25"
              }`}>
                {user.role}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navigation.map((item) => {
              if (!item.show) return null;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center justify-between text-sm px-3.5 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/80 transition-all font-medium group"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                    <span>{item.name}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-slate-600" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="p-6 border-t border-slate-900/60 space-y-4">
          <Link
            href="/"
            className="flex items-center gap-3 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>กลับไปยังหน้าหลักของบล็อก</span>
          </Link>

          <SignOutButton />
        </div>
      </aside>

      {/* Content Panel */}
      <main className="flex-1 overflow-x-hidden p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
