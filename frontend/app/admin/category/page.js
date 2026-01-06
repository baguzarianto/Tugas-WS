"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../services/api";
import Sidebar from "../../../components/Sidebar";

export default function CategoryPage() {
  const [kategori, setKategori] = useState([]);
  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [editItem, setEditItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const loadKategori = async () => {
    try {
      const res = await api.get("/category");
      setKategori(res.data);
    } catch (err) {
      console.error("Gagal load kategori", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    loadKategori();
  }, []);

  const handleSubmit = async () => {
    if (!nama) return alert("Nama kategori wajib diisi");
    setSubmitting(true);
    try {
      if (editItem) {
        await api.put(`/category/${editItem.id}`, {
          nama_kategori: nama,
          deskripsi,
        });
        setEditItem(null);
      } else {
        await api.post("/category", {
          nama_kategori: nama,
          deskripsi,
        });
      }
      setNama("");
      setDeskripsi("");
      loadKategori();
    } catch (err) {
      alert("Gagal menyimpan kategori");
    } finally {
      setSubmitting(false);
    }
  };

  const hapus = async (id) => {
    if (!confirm("Hapus kategori ini?")) return;
    try {
      await api.delete(`/category/${id}`);
      loadKategori();
    } catch (err) {
      alert("Gagal hapus kategori");
    }
  };

  const edit = (item) => {
    setEditItem(item);
    setNama(item.nama_kategori);
    setDeskripsi(item.deskripsi || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditItem(null);
    setNama("");
    setDeskripsi("");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Manajemen Kategori
          </h1>
          <p className="text-gray-500 mt-1">Kelompokkan menu Anda untuk mempermudah pelanggan.</p>
        </div>

        {/* FORM SECTION */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-10">
          <div className={`px-6 py-4 text-white font-bold flex items-center gap-2 ${editItem ? 'bg-amber-500' : 'bg-blue-600'}`}>
            {editItem ? "✏️ Edit Kategori" : "➕ Tambah Kategori Baru"}
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nama Kategori</label>
                <input
                  className="w-full border-gray-200 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Contoh: Makanan Berat, Minuman Dingin"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Deskripsi Singkat</label>
                <input
                  className="w-full border-gray-200 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Penjelasan singkat kategori..."
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-50">
              {editItem && (
                <button
                  onClick={cancelEdit}
                  className="px-6 py-2.5 rounded-lg font-semibold text-gray-500 hover:bg-gray-100 transition"
                >
                  Batal
                </button>
              )}
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className={`px-8 py-2.5 rounded-lg font-bold text-white shadow-lg transition transform active:scale-95 ${
                  submitting ? 'bg-gray-400' : (editItem ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700')
                }`}
              >
                {editItem ? (submitting ? "Memproses..." : "Update Kategori") : "Simpan Kategori"}
              </button>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100">
            <h3 className="font-bold text-gray-700">Daftar Kategori Tersedia</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-[11px] uppercase tracking-wider border-b border-gray-100">
                  <th className="px-6 py-4 font-semibold">Nama Kategori</th>
                  <th className="px-6 py-4 font-semibold">Deskripsi</th>
                  <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {kategori.map((k) => (
                  <tr key={k.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-bold text-gray-800">{k.nama_kategori}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {k.deskripsi || <span className="text-gray-300 italic">Tidak ada deskripsi</span>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => edit(k)}
                          className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"
                          title="Edit"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => hapus(k.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Hapus"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                
                {kategori.length === 0 && (
                  <tr>
                    <td colSpan="3" className="px-6 py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center">
                        <span className="text-3xl mb-2">📂</span>
                        <p>Belum ada kategori yang ditambahkan.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}