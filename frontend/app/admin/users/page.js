"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../services/api";
import Sidebar from "../../../components/Sidebar";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Gagal load users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    loadUsers();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Data Admin
          </h1>
          <p className="text-gray-500 mt-1">Daftar pengguna yang memiliki akses ke sistem</p>
        </div>

        {/* TABLE CARD */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-white border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-700">Administrator Terdaftar</h3>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              {users.length} User
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-[11px] uppercase tracking-wider border-b border-gray-100 bg-gray-50/30">
                  <th className="px-6 py-4 font-semibold">Profil Admin</th>
                  <th className="px-6 py-4 font-semibold">Alamat Email</th>
                  <th className="px-6 py-4 font-semibold">Hak Akses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr>
                    <td colSpan="3" className="px-6 py-10 text-center text-gray-400">
                      Memuat data pengguna...
                    </td>
                  </tr>
                ) : users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-200">
                          {u.nama ? u.nama.charAt(0).toUpperCase() : "A"}
                        </div>
                        <span className="font-bold text-gray-800">{u.nama}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {u.email}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        u.role === 'admin' 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          u.role === 'admin' ? 'bg-green-500' : 'bg-blue-500'
                        }`}></span>
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}

                {!loading && users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center text-gray-400">
                        <span className="text-4xl mb-2">👤</span>
                        <p className="font-medium">Tidak ada data admin ditemukan.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* INFORMASI TAMBAHAN */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 flex items-start gap-3">
          <span className="text-blue-600 mt-0.5 text-lg">ℹ️</span>
          <p className="text-sm text-blue-700 leading-relaxed">
            Halaman ini menampilkan semua akun yang memiliki hak akses ke sistem. 
            Pastikan setiap admin menggunakan password yang kuat untuk menjaga keamanan data catering Anda.
          </p>
        </div>
      </main>
    </div>
  );
}