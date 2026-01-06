"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  const menuClass = (path) =>
    pathname === path
      ? "flex items-center gap-3 px-4 py-2.5 bg-blue-50 text-blue-700 rounded-lg font-semibold transition-all"
      : "flex items-center gap-3 px-4 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-lg transition-all";

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-5 flex flex-col">
      {/* BRAND / TITLE */}
      <div className="px-4 mb-10">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">
          Admin<span className="text-blue-600">Catering</span>
        </h2>
        <div className="h-1 w-8 bg-blue-600 rounded-full mt-1"></div>
      </div>

      <nav className="flex-1 space-y-7">
        {/* SECTION 1: PRODUK */}
        <div>
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
            Menu Utama
          </p>
          <div className="space-y-1">
            <Link href="/admin/menu" className={menuClass("/admin/menu")}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              <span className="text-sm">Daftar Menu</span>
            </Link>
            <Link href="/admin/category" className={menuClass("/admin/category")}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span className="text-sm">Kategori</span>
            </Link>
          </div>
        </div>

        {/* SECTION 2: USERS */}
        <div>
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
            Pengaturan
          </p>
          <div className="space-y-1">
            <Link href="/admin/users" className={menuClass("/admin/users")}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="text-sm">Kelola Admin</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* LOGOUT */}
      <div className="pt-5 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-gray-400 hover:text-red-500 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="text-sm font-medium">Log out</span>
        </button>
      </div>
    </aside>
  );
}