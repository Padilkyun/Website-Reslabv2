'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';

interface Berita {
  id: number;
  title: string;
  content: string;
  image?: string | null;
  date: string;
}

export default function BeritaPage() {
  const [data, setData] = useState<Berita[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/berita/all');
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

  if (loading) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center text-white">Memuat berita...</div>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center text-red-400">Gagal memuat berita.</div>
      </div>
    </div>
  );

  if (!data || data.length === 0) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center text-gray-300">Belum ada berita.</div>
      </div>
    </div>
  );

  return (
    <>
      <main className="min-h-screen bg-black py-20 looping-bg">
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Berita ResLab</h1>
            <p className="text-gray-300 text-lg">Informasi terkini dan berita terbaru dari ResLab</p>
          </div>

          {/* Berita Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((news) => (
              <Link key={news.id} href={`/informasi/berita/${news.id}`} className="group">
                <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden hover:bg-white/15 transition-all duration-300 h-full">
                  {news.image ? (
                    <img
                      src={news.image}
                      alt={news.title}
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        if (!img.dataset.fallback) {
                          img.src = '/uploads/placeholder.png';
                          img.dataset.fallback = '1';
                        }
                      }}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-b from-orange-500 to-orange-700 flex items-center justify-center">
                      <div className="text-center px-4">
                        <h4 className="text-white font-bold text-lg">{news.title}</h4>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-orange-400 transition-colors">{news.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">
                      {new Date(news.date).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="text-gray-300 line-clamp-3">{news.content}</p>
                    <div className="mt-4 text-orange-400 font-medium group-hover:text-orange-300 transition-colors">
                      Baca Selengkapnya →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
