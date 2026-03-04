'use client';

import { useState } from 'react';

interface SOP {
  title: string;
  content: string;
}

const sopData: SOP[] = [
  {
    title: 'SOP Labor',
    content: 'Standar Operasional Prosedur (SOP) Laboratorium ResLab.\n\n1. Masuk laboratorium dengan kartu akses.\n2. Gunakan APD (alat pelindung diri) yang disediakan.\n3. Jangan menyentuh peralatan tanpa izin.\n4. Laporkan kerusakan segera ke pengawas.\n5. Keluar laboratorium dengan membersihkan area kerja.\n\nCatatan: Patuhi aturan keselamatan untuk menghindari kecelakaan.'
  },
  {
    title: 'SOP Peminjaman',
    content: 'Standar Operasional Prosedur (SOP) Peminjaman Alat.\n\n1. Daftar sebagai pengguna terdaftar.\n2. Pilih alat dari katalog dan tentukan jumlah.\n3. Submit permintaan peminjaman melalui sistem.\n4. Tunggu persetujuan admin (status pending).\n5. Ambil alat setelah disetujui dan tandatangani resi.\n6. Kembalikan alat tepat waktu untuk menghindari denda.\n\nCatatan: Peminjaman maksimal 7 hari untuk mahasiswa.'
  }
];

export default function SOP() {
  const [selectedSOP, setSelectedSOP] = useState<SOP | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (sop: SOP) => {
    setSelectedSOP(sop);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedSOP(null);
  };

  return (
    <>
      <main className="min-h-screen bg-black py-20 looping-bg">
        <div className="max-w-7xl mx-auto px-4">
          {/* Title */}
          <div className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-xl mb-8 text-center max-w-max mx-auto">
            SOP Labor & Peminjaman
          </div>

          {/* Separator */}
          <div className="w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full my-8"></div>

          {/* SOP Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sopData.map((sop, index) => (
              <div
                key={index}
                onClick={() => openModal(sop)}
                className="relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer group bg-white/10 backdrop-blur-md border border-white/20 hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-6">
                    <h3 className="text-white font-bold text-xl mb-4">{sop.title}</h3>
                    <p className="text-gray-300">Klik untuk melihat detail SOP</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/20 backdrop-blur-md rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm">Lihat Detail</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal */}
      {modalOpen && selectedSOP && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={closeModal}>
          <div
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">{selectedSOP.title}</h2>
              <button
                onClick={closeModal}
                className="text-white hover:text-gray-300 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="text-gray-200 whitespace-pre-wrap">
              {selectedSOP.content}
            </div>
            <button
              onClick={closeModal}
              className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
}
