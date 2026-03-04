"use client";

import { useEffect, useState } from 'react';
import Footer from '@/components/Footer';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';

interface PeminjamanItem {
  id: number;
  peminjamanId: number;
  barang: { id: number; name: string };
  quantity: number;
  returnRequestedQuantity?: number;
  returnedQuantity?: number;
}

interface PeminjamanRow {
  id: number;
  status: string;
  createdAt: string;
  items: PeminjamanItem[];
}

export default function PengembalianPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<PeminjamanRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [values, setValues] = useState<Record<number, number>>({});
  const [selectedPeminjaman, setSelectedPeminjaman] = useState<PeminjamanRow | null>(null);

  useEffect(() => {
    if (user) fetchData(); else setLoading(false);
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/peminjaman', { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        const data = await res.json();
        setRows(data);
      }
    } catch (e) {
      console.error(e);
    } finally { setLoading(false); }
  };

  const setVal = (itemId: number, v: number) => setValues(prev => ({ ...prev, [itemId]: v }));

  const submitRequests = async (peminjamanId: number) => {
    const token = localStorage.getItem('token');
    const requestItems = Object.entries(values).map(([k, v]) => ({ itemId: parseInt(k), requestQuantity: v }));
    try {
      const res = await fetch('/api/peminjaman', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id: peminjamanId, requestReturns: requestItems })
      });
      if (res.ok) {
        toast.success('Return request submitted');
        setValues({});
        fetchData();
      } else {
        const j = await res.json(); toast.error(j.error || 'Failed');
      }
    } catch (e) { console.error(e); toast.error('Error'); }
  };

  if (loading) return (<main className="min-h-screen bg-black flex items-center justify-center"><div className="text-white">Loading...</div></main>);
  if (!user) return (<main className="min-h-screen bg-black flex items-center justify-center"><div className="text-white">Please login to request returns.</div></main>);

  return (
    <>
      <main className="min-h-screen bg-black py-20">
        <div className="max-w-4xl mx-auto px-4 text-white">
          <h1 className="text-3xl font-bold mb-6 text-center">Pengembalian Alat</h1>
          <p className="text-center text-gray-300 mb-8">Kelola pengembalian alat yang telah dipinjam. Pilih jumlah yang ingin dikembalikan untuk setiap item.</p>
          {rows.length === 0 && <div className="text-gray-300 text-center">Anda belum memiliki peminjaman yang dapat dikembalikan.</div>}

          {rows.filter(row => row.status === 'approved').map(row => (
            <div key={row.id} className="bg-white/10 backdrop-blur-md border border-orange-500/50 p-6 rounded-lg mb-6 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <div className="font-bold text-lg">Peminjaman #{row.id}</div>
                  <div className="text-sm text-gray-400">{new Date(row.createdAt).toLocaleDateString('id-ID')}</div>
                </div>
                <div className="text-sm bg-orange-500 px-3 py-1 rounded-full">Status: {row.status}</div>
              </div>

              <div className="space-y-4">
                {row.items.map(it => (
                  <div key={it.id} className="bg-black/20 p-4 rounded flex items-center justify-between">
                    <div>
                      <div className="font-medium text-lg">{it.barang.name}</div>
                      <div className="text-sm text-gray-400">Dipinjam: {it.quantity} • Sudah diminta: {it.returnRequestedQuantity ?? 0} • Sudah dikembalikan: {it.returnedQuantity ?? 0}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="text-sm">Jumlah Kembali:</label>
                      <input
                        type="number"
                        min={0}
                        max={it.quantity - (it.returnRequestedQuantity ?? 0) - (it.returnedQuantity ?? 0)}
                        value={values[it.id] ?? 0}
                        onChange={(e) => setVal(it.id, Math.max(0, Math.min(it.quantity - (it.returnRequestedQuantity ?? 0) - (it.returnedQuantity ?? 0), parseInt(e.target.value || '0'))))}
                        className="w-20 p-2 rounded text-white text-center"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={() => submitRequests(row.id)}
                  className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full text-white font-semibold transition-colors"
                >
                  Kirim Permintaan Pengembalian
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
