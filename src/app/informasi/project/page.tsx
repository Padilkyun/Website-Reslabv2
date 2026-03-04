'use client';

import { useEffect, useState } from 'react';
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

export default function ProjectPage() {
  const [data, setData] = useState<Project[] | null>(null);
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
        <div className="text-center text-white">Memuat project...</div>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center text-red-400">Gagal memuat project.</div>
      </div>
    </div>
  );

  if (!data || data.length === 0) return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center text-gray-300">Belum ada project.</div>
      </div>
    </div>
  );

  return (
    <>
      <main className="min-h-screen bg-black py-20 looping-bg">
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Project ResLab</h1>
            <p className="text-gray-300 text-lg">Koleksi project inovatif dari ResLab</p>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((project) => (
              <Link key={project.id} href={`/informasi/project/${project.id}`} className="group">
                <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden hover:bg-white/15 transition-all duration-300 h-full">
                  {project.image && project.image.startsWith('/uploads/') ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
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
                    <div className="w-full h-48 bg-gradient-to-b from-orange-500 to-orange-700 flex items-center justify-center relative">
                      <img
                        src="/uploads/placeholder.png"
                        alt="Placeholder"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="text-center">
                          <div className="text-white text-xl font-bold mb-2">{project.title}</div>
                          <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm inline-block">{project.type}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">{project.type}</span>
                      <span className="text-sm text-gray-400">
                        {new Date(project.createdAt).toLocaleDateString('id-ID', {
                          year: 'numeric',
                          month: 'short'
                        })}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-orange-400 transition-colors">{project.title}</h3>
                    <p className="text-gray-300 line-clamp-3">{project.description}</p>
                    <div className="mt-4 text-orange-400 font-medium group-hover:text-orange-300 transition-colors">
                      Lihat Detail →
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
