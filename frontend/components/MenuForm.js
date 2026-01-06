"use client";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function MenuForm({ editItem = null, onSuccess, onCancelEdit }) {
  const [namaMenu, setNamaMenu] = useState("");
  const [harga, setHarga] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [kategori, setKategori] = useState("");
  const [kategoriList, setKategoriList] = useState([]);
  const [loadingKategori, setLoadingKategori] = useState(false);
  const [kategoriError, setKategoriError] = useState(null);
  const [gambarFile, setGambarFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Preview Gambar saat user memilih file baru
  useEffect(() => {
    if (!gambarFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(gambarFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [gambarFile]);

  useEffect(() => {
    const fetchKategori = async () => {
      setLoadingKategori(true);
      setKategoriError(null);
      try {
        const res = await api.get("/category");
        const list = Array.isArray(res.data) ? res.data : [];
        setKategoriList(list);
        if (editItem && editItem.id_kategori) setKategori(editItem.id_kategori);
        if (list.length === 0) setKategoriError("Kategori tidak tersedia");
      } catch (err) {
        setKategoriError("Gagal memuat kategori");
      } finally {
        setLoadingKategori(false);
      }
    };
    fetchKategori();
  }, [editItem]);

  useEffect(() => {
    if (editItem) {
      setNamaMenu(editItem.nama_menu || "");
      setHarga(editItem.harga || "");
      setDeskripsi(editItem.deskripsi || "");
      setKategori(editItem.id_kategori || "");
    } else {
      setNamaMenu("");
      setHarga("");
      setDeskripsi("");
      setKategori("");
    }
    setGambarFile(null);
  }, [editItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("nama_menu", namaMenu);
      formData.append("harga", harga);
      formData.append("deskripsi", deskripsi);
      formData.append("id_kategori", kategori);
      if (gambarFile) formData.append("gambar", gambarFile);

      const menuId = editItem?.id_menu ?? editItem?.id;
      if (editItem && menuId) {
        await api.put(`/menu/${menuId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/menu", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      onSuccess();
      setNamaMenu("");
      setHarga("");
      setDeskripsi("");
      setKategori("");
      setGambarFile(null);
      setPreviewUrl(null);
    } catch (err) {
      alert("Gagal menyimpan menu");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-8">
      {/* Header Form */}
      <div className={`p-4 text-white flex justify-between items-center ${editItem ? 'bg-orange-500' : 'bg-blue-600'}`}>
        <h2 className="font-bold flex items-center gap-2">
          {editItem ? "✏️ Edit Menu" : "➕ Tambah Menu Baru"}
        </h2>
        {editItem && (
          <button onClick={onCancelEdit} className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-sm transition">
            Batal
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Bagian Kiri: Upload Gambar */}
          <div className="w-full lg:w-1/3">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Foto Menu</label>
            <div className="relative group border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center hover:border-orange-400 transition-colors bg-gray-50 h-64 overflow-hidden">
              
              {(previewUrl || (editItem && editItem.gambar && !gambarFile)) ? (
                <img
                  src={previewUrl || `http://localhost:5000/uploads/${encodeURIComponent(editItem.gambar)}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="Preview"
                />
              ) : (
                <div className="text-center">
                  <span className="text-4xl text-gray-400">🖼️</span>
                  <p className="text-xs text-gray-500 mt-2">Belum ada foto</p>
                </div>
              )}

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <label className="cursor-pointer bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                  Pilih File
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => setGambarFile(e.target.files[0] || null)}
                  />
                </label>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 italic">* Format: JPG, PNG, WEBP (Maks 2MB)</p>
          </div>

          {/* Bagian Kanan: Detail Data */}
          <div className="w-full lg:w-2/3 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nama Menu</label>
                <input
                  type="text"
                  value={namaMenu}
                  onChange={(e) => setNamaMenu(e.target.value)}
                  placeholder="Contoh: Nasi Goreng Spesial"
                  className="w-full border-gray-200 border p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Kategori</label>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full border-gray-200 border p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none transition appearance-none"
                  required
                >
                  <option value="">-- Pilih Kategori --</option>
                  {kategoriList.map((k) => (
                    <option key={k.id} value={k.id}>{k.nama_kategori}</option>
                  ))}
                </select>
                {loadingKategori && <p className="text-[10px] text-gray-400">Memuat kategori...</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Harga (Rp)</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400">Rp</span>
                  <input
                    type="number"
                    value={harga}
                    onChange={(e) => setHarga(e.target.value)}
                    placeholder="0"
                    className="w-full border-gray-200 border p-3 pl-10 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none transition"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Deskripsi Singkat</label>
              <textarea
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Jelaskan apa aja isinya... "
                rows="4"
                className="w-full border-gray-200 border p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none transition"
              />
            </div>

            <div className="flex justify-end pt-4 border-t">
              <button
                type="submit"
                disabled={submitting}
                className={`flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white shadow-lg transition transform active:scale-95 ${
                  submitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-green-200'
                }`}
              >
                {submitting ? (
                   <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                ) : null}
                {submitting ? "Proses..." : editItem ? "Simpan Perubahan" : "Simpan Menu"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}