'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/Footer';

interface Project {
  id: number;
  title: string;
  image?: string | null;
  description: string;
  type: string;
  createdAt: string;
}

export default function ProjectDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/projects/all');
        if (!res.ok) throw new Error('Failed to fetch projects');
        const json = await res.json();
        const project = json.find((p: Project) => p.id === parseInt(id));
        if (!project) throw new Error('Project not found');
        if (mounted) setData(project);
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
        <div className="text-center text-white">Memuat project...</div>
      </div>
    </div>
  );

  if (error || !data) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center text-red-400">Project tidak ditemukan.</div>
        <div className="text-center mt-4">
          <Link href="/informasi/project" className="text-orange-400 hover:text-orange-300">
            ← Kembali ke Project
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
            <Link href="/informasi/project" className="text-orange-400 hover:text-orange-300 flex items-center gap-2">
              ← Kembali ke Project
            </Link>
          </div>

          {/* Project Header */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden mb-8">
            {data.image && data.image.startsWith('/uploads/') ? (
              <img
                src={data.image}
                alt={data.title}
                className="w-full h-64 md:h-96 object-cover"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.style.display = 'none';
                  const parent = img.parentElement as HTMLElement | null;
                  if (parent) {
                    const placeholder = parent.querySelector('.project-fallback') as HTMLElement | null;
                    if (placeholder) placeholder.classList.remove('hidden');
                  }
                }}
              />
            ) : (
              <div className="w-full h-64 md:h-96 bg-gradient-to-b from-orange-500 to-orange-700 flex items-center justify-center relative">
                <img
                  src="/uploads/placeholder.png"
                  alt="Placeholder"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="text-center">
                    <div className="text-white text-3xl font-bold mb-2">{data.title}</div>
                    <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm inline-block">{data.type}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium">{data.type}</span>
            <span className="text-gray-400">
              {new Date(data.createdAt).toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">{data.title}</h1>

          <div className="prose prose-lg prose-invert max-w-none">
            <div className="text-gray-300 leading-relaxed whitespace-pre-line">
              {data.description}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
