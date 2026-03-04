'use client';

import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';

interface Barang {
  id: number;
  name: string;
  image?: string;
  quantity: number;
  category: {
    name: string;
  };
}

export default function Alat() {
  const { user } = useAuth();
  const { cart, addToCart, updateQuantity, removeFromCart, clearCart } = useCart();
  const router = useRouter();
  const [barang, setBarang] = useState<Barang[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAlasanModal, setShowAlasanModal] = useState(false);
  const [alasan, setAlasan] = useState('');
  const itemsPerPage = 9;

  useEffect(() => {
    fetchBarang();
  }, []);

  const fetchBarang = async () => {
    try {
      const res = await fetch('/api/admin/barang');
      if (res.ok) {
        const data = await res.json();
        setBarang(data);
      }
    } catch (error) {
      console.error('Error fetching barang:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    return [...new Set(barang.map(b => b.category.name))];
  }, [barang]);

  const filteredBarang = useMemo(() => {
    return barang.filter(b =>
      b.name.toLowerCase().includes(search.toLowerCase()) &&
      (selectedCategories.length === 0 || selectedCategories.includes(b.category.name))
    );
  }, [barang, search, selectedCategories]);

  const totalPages = Math.ceil(filteredBarang.length / itemsPerPage);
  const paginatedBarang = filteredBarang.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const addToCartLocal = (b: Barang) => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    const qty = quantities[b.id] || 0;
    if (qty <= 0 || qty > b.quantity) return;
    addToCart(b, qty);
    setQuantities(prev => ({ ...prev, [b.id]: 0 }));
  };

  const increaseQty = (id: number) => {
    const item = barang.find(b => b.id === id);
    if (!item) return;
    setQuantities(prev => ({ ...prev, [id]: Math.min((prev[id] || 0) + 1, item.quantity) }));
  };

  const decreaseQty = (id: number) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) - 1) }));
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const submitPeminjaman = async () => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    setShowAlasanModal(true);
  };

  const confirmSubmitPeminjaman = async () => {
    if (!alasan.trim()) {
      toast.error('Alasan peminjaman harus diisi');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/peminjaman', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: cart.map(item => ({ tool: { id: item.barang.id }, quantity: item.quantity })),
          alasan: alasan.trim()
        })
      });
      if (res.ok) {
        toast.success('Peminjaman submitted successfully');
        clearCart();
        setAlasan('');
        setShowAlasanModal(false);
      } else {
        toast.error('Failed to submit');
      }
    } catch (error) {
      toast.error('Error submitting peminjaman');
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

  return (
    <>
      <main className="min-h-screen bg-cover bg-center py-20" style={{ backgroundImage: "url('/back1.jpg')" }}>
        <div className="max-w-7xl mx-auto px-4 flex gap-8">
          {/* Sidebar */}
          <div className="w-80 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 h-fit">
            {/* Cart */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Keranjang</h3>
              {cart.length === 0 ? (
                <p className="text-gray-300">Keranjang kosong</p>
              ) : (
                <ul className="space-y-2">
                  {cart.map(item => (
                    <li key={item.barang.id} className="text-white flex items-center justify-between">
                      <span>{item.barang.name} x {item.quantity}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.barang.id, item.quantity - 1)}
                          className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-orange-600 text-sm"
                        >
                          -
                        </button>
                        <span className="text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.barang.id, item.quantity + 1)}
                          className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-orange-600 text-sm"
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {cart.length > 0 && (
                <button
                  onClick={submitPeminjaman}
                  className="mt-4 w-full bg-orange-500 text-white py-2 rounded font-semibold hover:bg-orange-600"
                >
                  Submit Peminjaman
                </button>
              )}
            </div>

            {/* Filters */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Kategori</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center text-white">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                      className="mr-2"
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search */}
            <div className="mb-8">
              <input
                type="text"
                placeholder="Cari alat..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Barang Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedBarang.map(b => (
                <Link key={b.id} href={`/alat/${b.id}`}>
                  <div className="relative h-80 rounded-xl overflow-hidden shadow-lg cursor-pointer group">
                    <img
                      src={b.image || '/uploads/placeholder.png'}
                      alt={b.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { const img = e.currentTarget as HTMLImageElement; if (!img.dataset.fallback) { img.src = '/uploads/placeholder.png'; img.dataset.fallback = '1'; } }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20 p-4">
                      <h3 className="text-orange-500 font-bold text-lg">{b.name}</h3>
                      <p className="text-orange-300 text-sm mb-2">{b.category.name}</p>
                      <p className="text-black text-sm mb-2">Tersedia: {b.quantity}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <button
                            onClick={(e) => { e.preventDefault(); decreaseQty(b.id); }}
                            className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-orange-600"
                          >
                            -
                          </button>
                          <span className="mx-3 text-white">{quantities[b.id] || 0}</span>
                          <button
                            onClick={(e) => { e.preventDefault(); increaseQty(b.id); }}
                            className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-orange-600"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={(e) => { e.preventDefault(); addToCartLocal(b); }}
                          className="bg-orange-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
                        >
                          Pinjam
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-8 gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-4 py-2 rounded-xl transition-colors ${
                      currentPage === page
                        ? 'bg-orange-500 text-white'
                        : 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Alasan Modal */}
      {showAlasanModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4 text-white">Alasan Peminjaman</h3>
            <textarea
              value={alasan}
              onChange={(e) => setAlasan(e.target.value)}
              placeholder="Masukkan alasan peminjaman..."
              className="w-full p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg mb-4 resize-none text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
              rows={4}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowAlasanModal(false)}
                className="flex-1 bg-gray-500/80 backdrop-blur-md border border-white/20 text-white py-2 rounded font-semibold hover:bg-gray-600/80"
              >
                Batal
              </button>
              <button
                onClick={confirmSubmitPeminjaman}
                className="flex-1 bg-orange-500/80 backdrop-blur-md border border-white/20 text-white py-2 rounded font-semibold hover:bg-orange-600/80"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
