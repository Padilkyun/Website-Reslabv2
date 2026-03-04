"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Berita {
  id: number;
  title: string;
  content: string;
  image?: string | null;
  date: string;
}

export default function BeritaList() {
  const [data, setData] = useState<Berita[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/berita');
        if (!res.ok) throw new Error('Failed to fetch berita');
        const json = await res.json();
        if (mounted) setData(json);
      } catch (e: any) {
        if (mounted) setError(e.message || 'Error');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchData();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="text-center text-gray-300">Memuat berita...</div>;
  if (error) return <div className="text-center text-red-400">Gagal memuat berita. <button className="underline" onClick={() => { setData(null); setLoading(true); setError(null); fetch('/api/berita').then(r=>r.json()).then(j=>setData(j)).catch(()=>setError('Retry failed')).finally(()=>setLoading(false)); }}>Coba lagi</button></div>;
  if (!data || data.length === 0) return <div className="text-center text-gray-300">Belum ada berita.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {data.map((news) => (
        <Link key={news.id} href={`/informasi/berita/${news.id}`} className="group">
          <div className="news-card bg-white/5 rounded-lg overflow-hidden cursor-pointer hover:bg-white/10 transition-all duration-300 focus:outline-none focus:ring-0">
            {news.image ? (
              <img
                src={news.image}
                alt={news.title}
                onError={(e) => { const img = e.currentTarget as HTMLImageElement; if (!img.dataset.fallback) { img.src = '/uploads/placeholder.png'; img.dataset.fallback = '1'; } }}
                className="w-full h-62 object-cover rounded-t-lg"
              />
            ) : (
              <div className="w-full h-62 rounded-t-lg bg-gradient-to-b from-black to-orange-500 flex items-center justify-center">
                <div className="text-center px-4">
                  <h4 className="text-white font-bold">{news.title}</h4>
                </div>
              </div>
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">{news.title}</h3>
              <p className="text-sm text-gray-400 mb-1">{new Date(news.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="text-sm text-gray-300 line-clamp-3">{news.content}</p>
              <div className="mt-2 text-orange-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Baca Selengkapnya →
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
