"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../services/api";
import Sidebar from "../../../components/Sidebar";
import MenuForm from "../../../components/MenuForm";

export default function MenuAdminPage() {
  const [menu, setMenu] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const loadMenu = async () => {
    setLoading(true);
    try {
      const res = await api.get("/menu");
      setMenu(res.data);
    } catch (err) {
      console.error(err);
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
    loadMenu();
  }, []);

  const hapus = async (id) => {
    if (!confirm("⚠️ Hapus menu ini secara permanen?")) return;
    try {
      await api.delete(`/menu/${id}`);
      loadMenu();
    } catch (err) {
      alert("Gagal menghapus menu");
    }
  };

  const handleEdit = (item) => {
    setSelectedMenu(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearEdit = () => setSelectedMenu(null);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 p-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Manajemen Menu
          </h1>
          <p className="text-gray-500 mt-1">
            Atur daftar hidangan, harga, dan kategori restoran Anda.
          </p>
        </div>

        {/* Form Section */}
        <div className="mb-12">
          <MenuForm
            editItem={selectedMenu}
            onSuccess={() => {
              loadMenu();
              clearEdit();
            }}
            onCancelEdit={clearEdit}
          />
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
            <h2 className="text-lg font-bold text-gray-800">Daftar Menu</h2>
            <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {menu.length} Total Item
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/50 text-gray-500 text-[11px] uppercase tracking-widest border-b border-gray-100">
                  <th className="px-6 py-4 font-semibold text-left">Info Menu</th>
                  <th className="px-6 py-4 font-semibold text-left">Kategori</th>
                  <th className="px-6 py-4 font-semibold text-left">Harga</th>
                  <th className="px-6 py-4 font-semibold text-left">Deskripsi</th>
                  <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-400 animate-pulse">
                      Menghubungkan ke server...
                    </td>
                  </tr>
                ) : menu.map((item) => (
                  <tr 
                    key={item.id} 
                    className={`group transition-all hover:bg-gray-50/80 ${selectedMenu?.id === item.id ? "bg-orange-50/50" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100 shadow-sm">
                          <img
                            src={item.gambar ? `http://localhost:5000/uploads/${encodeURIComponent(item.gambar)}` : "https://via.placeholder.com/100"}
                            alt={item.nama_menu}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                          />
                        </div>
                        <span className="font-bold text-gray-800">{item.nama_menu}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/10">
                        {item.nama_kategori || "Umum"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-900 font-semibold text-sm">
                        Rp {Number(item.harga).toLocaleString("id-ID")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-500 max-w-[200px] truncate" title={item.deskripsi}>
                        {item.deskripsi || "-"}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center items-center gap-3">
                        <button 
                          onClick={() => handleEdit(item)}
                          className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-lg transition-colors"
                          title="Edit Menu"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => hapus(item.id)}
                          className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors"
                          title="Hapus Menu"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {!loading && menu.length === 0 && (
              <div className="py-20 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 mb-4 text-2xl">
                  📦
                </div>
                <p className="text-gray-500 font-medium">Belum ada data menu yang ditambahkan.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}