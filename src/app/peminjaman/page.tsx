'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import Footer from '@/components/Footer';

interface Peminjaman {
  id: number;
  status: string;
  alasan?: string;
  createdAt: string;
  user?: {
    nama: string;
    angkatan?: string;
    email?: string;
  };
  items: {
    id: number;
    barang: {
      name: string;
    };
    quantity: number;
    returnRequestedQuantity?: number;
    returnedQuantity?: number;
  }[];
}

export default function Peminjaman() {
  const { user } = useAuth();
  const [peminjamanList, setPeminjamanList] = useState<Peminjaman[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPeminjaman, setSelectedPeminjaman] = useState<Peminjaman | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  useEffect(() => {
    if (user) {
      fetchPeminjaman();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchPeminjaman = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/peminjaman', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setPeminjamanList(data);
      }
    } catch (error) {
      console.error('Error fetching peminjaman:', error);
    } finally {
      setLoading(false);
    }
  };

  const openNota = (peminjaman: Peminjaman) => {
    setSelectedPeminjaman(peminjaman);
    setModalOpen(true);
  };

  // Return requests are handled on a dedicated page; users should go to /peminjaman/pengembalian

  const closeModal = () => {
    setModalOpen(false);
    setSelectedPeminjaman(null);
  };

  const printNota = () => {
    if (selectedPeminjaman) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Nota Peminjaman</title>
              <style>
                body {
                  font-family: Arial, sans-serif;
                  margin: 20px;
                }
                .header {
                  text-align: center;
                  margin-bottom: 20px;
                  background-color: rgba(255, 255, 255, 0.8);
                  padding: 10px;
                  border-radius: 10px;
                }
                .logo {
                  width: 100px;
                  height: auto;
                  margin-bottom: 10px;
                }
                .details { margin-bottom: 20px; background-color: rgba(255, 255, 255, 0.8); padding: 10px; border-radius: 10px; }
                .pengantar { margin-bottom: 20px; background-color: rgba(255, 255, 255, 0.8); padding: 10px; border-radius: 10px; }
                table { width: 100%; border-collapse: collapse; background-color: rgba(255, 255, 255, 0.8); border-radius: 10px; overflow: hidden; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .signature { margin-top: 20px; background-color: rgba(255, 255, 255, 0.8); padding: 10px; border-radius: 10px; }
                .signature-line { border-bottom: 1px solid #000; width: 200px; margin-top: 50px; }
              </style>
            </head>
            <body>
              <div class="header">
                <img src="/reslabtrans.png" alt="ResLab Logo" class="logo">
                <h1>Nota Peminjaman</h1>
                <p>ResLab - Robotics and Embedded System Laboratory</p>
              </div>
              <div class="details">
                <p><strong>Nama:</strong> ${user?.nama}</p>
                <p><strong>NIM:</strong> ${user?.nim}</p>
                <p><strong>Angkatan:</strong> ${user?.angkatan}</p>
                <p><strong>Tanggal:</strong> ${new Date(selectedPeminjaman.createdAt).toLocaleDateString('id-ID')}</p>
                <p><strong>Status:</strong> ${selectedPeminjaman.status}</p>
              </div>
              <div class="pengantar">
                <p>Saya dengan nama ${user?.nama} mengajukan peminjaman dengan detail sebagai berikut:</p>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Alat</th>
                    <th>Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  ${selectedPeminjaman.items.map(item => `
                    <tr>
                      <td>${item.barang.name}</td>
                      <td>${item.quantity}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              <div class="pengantar">
                <p>Dengan alasan: ${selectedPeminjaman.alasan || 'Tidak ada alasan yang diberikan'}</p>
              </div>
              <div class="signature">
                <p>Yang mengetahui,</p>
                <div class="signature-line"></div>
                <p>Nama:</p>
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(peminjamanList.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = peminjamanList.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  if (loading) {
    return (
      <>
        <main className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-white">Loading...</div>
        </main>
        <Footer />
      </>
    );
  }

  if (!user) {
    return (
      <>
        <main className="min-h-screen py-20 flex items-center justify-center" style={{ backgroundImage: "url('/inih.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div className="text-white">Please login to view peminjaman.</div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="min-h-screen py-20" style={{ backgroundImage: "url('/inih.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-xl mb-4 text-center max-w-max mx-auto">
            Peminjaman Alat
          </div>

          {/* Separator */}
          <div className="w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full my-8"></div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Link href="/alat" className="block">
              <div className="peminjaman-card">
                <h3 className="text-xl font-bold text-white mb-4">Peminjaman Alat Tugas Akhir</h3>
                <p className="text-gray-300">Proses peminjaman alat untuk keperluan tugas akhir mahasiswa.</p>
              </div>
            </Link>
            <Link href="/alat" className="block">
              <div className="peminjaman-card">
                <h3 className="text-xl font-bold text-white mb-4">Non Tugas Akhir</h3>
                <p className="text-gray-300">Peminjaman alat untuk keperluan non tugas akhir seperti proyek atau riset.</p>
              </div>
            </Link>
            <Link href="/peminjaman/pengembalian" className="block">
              <div className="peminjaman-card">
                <h3 className="text-xl font-bold text-white mb-4">Pengembalian Alat</h3>
                <p className="text-gray-300">Proses pengembalian alat yang telah dipinjam.</p>
              </div>
            </Link>
          </div>

          {/* Table */}
          <div className="bg-white/10 backdrop-blur-md border border-orange-500/50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Daftar Peminjaman</h3>
            <table className="w-full text-white">
              <thead>
                    <tr className="border-b border-orange-500/50">
                      <th className="text-left py-2 px-4">Tanggal</th>
                      <th className="text-left py-2 px-4">Nama Peminjam</th>
                      <th className="text-left py-2 px-4">Status</th>
                      <th className="text-left py-2 px-4">Aksi</th>
                    </tr>
                  </thead>
              <tbody>
                {currentItems.map((peminjaman) => (
                  <tr key={peminjaman.id} className="border-b border-orange-500/20">
                        <td className="py-2 px-4">{new Date(peminjaman.createdAt).toLocaleDateString('id-ID')}</td>
                        <td className="py-2 px-4">{peminjaman.user?.nama ?? '—'}</td>
                    <td className="py-2 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          peminjaman.status === 'approved'
                            ? 'bg-green-500 text-white'
                            : peminjaman.status === 'rejected'
                            ? 'bg-red-500 text-white'
                            : peminjaman.status === 'returned'
                            ? 'bg-blue-500 text-white'
                            : peminjaman.status === 'partially_returned'
                            ? 'bg-purple-500 text-white'
                            : 'bg-yellow-500 text-white'
                        }`}
                      >
                        {peminjaman.status.replace('_', ' ')}
                      </span>
                      {peminjaman.items.some(item => (item.returnRequestedQuantity ?? 0) > 0) && (
                        <div className="text-xs text-gray-300 mt-1">
                          Return requested: {peminjaman.items.reduce((sum, item) => sum + (item.returnRequestedQuantity ?? 0), 0)}
                        </div>
                      )}
                      {peminjaman.items.some(item => (item.returnedQuantity ?? 0) > 0) && (
                        <div className="text-xs text-gray-300">
                          Returned: {peminjaman.items.reduce((sum, item) => sum + (item.returnedQuantity ?? 0), 0)}
                        </div>
                      )}
                    </td>
                    <td className="py-2 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openNota(peminjaman)}
                          className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm hover:bg-orange-600 transition-colors"
                        >
                          Lihat Nota
                        </button>
                        {peminjaman.status === 'approved' && (
                          <button
                            onClick={() => window.location.href = '/peminjaman/pengembalian'}
                            className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm hover:bg-blue-600"
                          >
                            Ajukan Pengembalian
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-6 gap-2">
                <button
                  onClick={goToPrevious}
                  disabled={currentPage === 1}
                  className="px-3 py-1 bg-orange-500 text-white rounded-full text-sm hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      currentPage === page
                        ? 'bg-orange-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={goToNext}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 bg-orange-500 text-white rounded-full text-sm hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal for Nota */}
      {modalOpen && selectedPeminjaman && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={closeModal}>
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-4 text-black">Nota Peminjaman</h2>
            <p className="text-gray-800"><strong>Nama:</strong> {user.nama}</p>
            <p className="text-gray-800"><strong>NIM:</strong> {user.nim}</p>
            <p className="text-gray-800"><strong>Angkatan:</strong> {user.angkatan}</p>
            <p className="text-gray-800"><strong>Tanggal:</strong> {new Date(selectedPeminjaman.createdAt).toLocaleDateString('id-ID')}</p>
            <p className="text-gray-800"><strong>Status:</strong> {selectedPeminjaman.status}</p>
            <p className="text-gray-800"><strong>Alat:</strong></p>
            <ul className="text-gray-800">
              {selectedPeminjaman.items.map((item, index) => (
                <li key={index}>
                  {item.barang.name} x {item.quantity}
                  {item.returnRequestedQuantity && item.returnRequestedQuantity > 0 && (
                    <span className="text-yellow-600"> (Return requested: {item.returnRequestedQuantity})</span>
                  )}
                  {item.returnedQuantity && item.returnedQuantity > 0 && (
                    <span className="text-green-600"> (Returned: {item.returnedQuantity})</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <button
                onClick={printNota}
                className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-600 transition-colors"
              >
                Print
              </button>
              <button
                onClick={closeModal}
                className="bg-orange-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
