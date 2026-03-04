'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/Footer';

interface Berita {
  id: number;
  title: string;
  content: string;
  image?: string | null;
  date: string;
}

export default function BeritaDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<Berita | null>(null);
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
        const berita = json.find((b: Berita) => b.id === parseInt(id));
        if (!berita) throw new Error('Berita not found');
        if (mounted) setData(berita);
      } catch (e: any) {
        if (mounted) setError(e.message || 'Error');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    if (id) fetchData();
    return () => { mounted = false; };
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center text-white">Memuat berita...</div>
      </div>
    </div>
  );

  if (error || !data) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center text-red-400">Berita tidak ditemukan.</div>
        <div className="text-center mt-4">
          <Link href="/informasi/berita" className="text-orange-400 hover:text-orange-300">
            ← Kembali ke Berita
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <main className="min-h-screen bg-black py-20" style={{ backgroundImage: 'url(/inih.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <div className="mb-8">
            <Link href="/informasi/berita" className="text-orange-400 hover:text-orange-300 flex items-center gap-2">
              ← Kembali ke Berita
            </Link>
          </div>

          {/* Article Header */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden mb-8">
            {data.image && (
              <img
                src={data.image}
                alt={data.title}
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  if (!img.dataset.fallback) {
                    img.src = '/uploads/placeholder.png';
                    img.dataset.fallback = '1';
                  }
                }}
                className="w-full h-64 md:h-96 object-cover"
              />
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{data.title}</h1>
          <p className="text-gray-400 text-lg mb-6">
            {new Date(data.date).toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>

          <div className="prose prose-lg prose-invert max-w-none">
            <div className="text-gray-300 leading-relaxed whitespace-pre-line">
              {data.content}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
