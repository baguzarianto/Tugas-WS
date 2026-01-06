"use client";
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function MenuCustomerPage() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMenu = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/menu");
      const data = res && res.data ? res.data : [];
      setMenu(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal load menu", err);
      setError("Gagal memuat daftar menu");
      setMenu([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Hero Food"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Sajian Lezat Menanti Anda
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Nikmati berbagai pilihan menu terbaik dari bahan berkualitas tinggi yang dimasak dengan cinta.
          </p>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b pb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Daftar Menu Kami</h2>
            <p className="text-gray-500 mt-2">Pilih menu favorit Anda hari ini</p>
          </div>
          <div className="mt-4 md:mt-0">
             <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
               Total: {menu.length} Item
             </span>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center">{error}</div>
        ) : menu.length === 0 ? (
          <div className="text-center py-20 text-gray-500">Belum ada menu tersedia saat ini.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {menu.map((item) => (
              <div 
                key={item.id} 
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                {/* Image Wrapper */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={
                      item.gambar
                        ? `http://localhost:5000/uploads/${encodeURIComponent(item.gambar)}`
                        : "https://via.placeholder.com/400x300?text=No+Image"
                    }
                    alt={item.nama_menu}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x300?text=No+Image")}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full text-orange-600 uppercase">
                      {item.nama_kategori || 'General'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-xl text-gray-800 mb-1">{item.nama_menu}</h3>
                  <p className="text-orange-600 font-bold text-lg mb-3">
                    Rp {Number(item.harga ?? 0).toLocaleString("id-ID")}
                  </p>
                  {item.deskripsi && (
                    <p className="text-sm text-gray-600 line-clamp-2 italic">
                      "{item.deskripsi}"
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">Dapur Kita Catering</h3>
              <p className="text-gray-400 leading-relaxed">
                Menyediakan pengalaman kuliner tak terlupakan dengan cita rasa autentik sejak tahun 2024.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Jam Operasional</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>Senin - Jumat: 09:00 - 21:00</li>
                <li>Sabtu - Minggu: 10:00 - 22:00</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <p className="text-gray-400 text-sm">Jl. Madukoro, Tejosari, Kec. Metro Tim., Kota Metro, Lampung</p>
              <p className="text-gray-400 text-sm mt-2">Email: dapurkitacatering24@gmail.com</p>
              <p className="text-gray-400 text-sm">Telp: 087798970737</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} DapurKitaCatering. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}