'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';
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

export default function AlatDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { cart, addToCart } = useCart();
  const router = useRouter();
  const [barang, setBarang] = useState<Barang | null>(null);
  const [quantity, setQuantity] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBarang();
  }, [id]);

  const fetchBarang = async () => {
    try {
      const res = await fetch(`/api/admin/barang/${id}`);
      if (res.ok) {
        const data = await res.json();
        setBarang(data);
      } else {
        toast.error('Barang not found');
        router.push('/alat');
      }
    } catch (error) {
      console.error('Error fetching barang:', error);
      toast.error('Error loading barang');
    } finally {
      setLoading(false);
    }
  };

  const increaseQty = () => {
    if (!barang) return;
    setQuantity(prev => Math.min(prev + 1, barang.quantity));
  };

  const decreaseQty = () => {
    setQuantity(prev => Math.max(0, prev - 1));
  };

  const addToCartLocal = () => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    if (!barang || quantity <= 0) return;
    addToCart(barang, quantity);
    setQuantity(0);
    toast.success('Added to cart');
  };

  if (loading) {
    return (
      <>
        <main className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/back1.jpg')" }}>
          <div className="text-white">Loading...</div>
        </main>
        <Footer />
      </>
    );
  }

  if (!barang) {
    return (
      <>
        <main className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/back1.jpg')" }}>
          <div className="text-white">Barang not found</div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="min-h-screen bg-cover bg-center py-20" style={{ backgroundImage: "url('/back1.jpg')" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Image */}
              <div className="md:w-1/2">
                <img
                  src={barang.image || '/uploads/placeholder.png'}
                  alt={barang.name}
                  className="w-full h-96 object-cover rounded-xl"
                  onError={(e) => { const img = e.currentTarget as HTMLImageElement; if (!img.dataset.fallback) { img.src = '/uploads/placeholder.png'; img.dataset.fallback = '1'; } }}
                />
              </div>

              {/* Details */}
              <div className="md:w-1/2 text-white">
                <h1 className="text-3xl font-bold mb-4">{barang.name}</h1>
                <p className="text-gray-300 text-lg mb-2">Kategori: {barang.category.name}</p>
                <p className="text-gray-300 text-lg mb-6">Tersedia: {barang.quantity}</p>

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="block text-white text-lg mb-2">Jumlah:</label>
                  <div className="flex items-center">
                    <button
                      onClick={decreaseQty}
                      className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-orange-600"
                    >
                      -
                    </button>
                    <span className="mx-4 text-white text-xl">{quantity}</span>
                    <button
                      onClick={increaseQty}
                      className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-orange-600"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={addToCartLocal}
                  disabled={quantity === 0}
                  className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
                >
                  Tambah ke Keranjang
                </button>

                {/* Cart Summary */}
                {cart.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2">Keranjang:</h3>
                    <ul className="space-y-1">
                      {cart.map(item => (
                        <li key={item.barang.id} className="text-white">
                          {item.barang.name} x {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Back Button */}
                <button
                  onClick={() => router.push('/alat')}
                  className="w-full bg-gray-500 text-white py-2 rounded-xl font-semibold hover:bg-gray-600"
                >
                  Kembali ke Daftar Alat
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
