"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  image?: string | null;
  description: string;
  type: string;
}

export default function ProjectList() {
  const [data, setData] = useState<Project[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const truncateText = (text: string, maxWords: number) => {
    const words = text.split(' ');
    if (words.length > maxWords) {
      return words.slice(0, maxWords).join(' ') + '...';
    }
    return text;
  };

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/projects');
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

  if (loading) return <div className="text-center text-gray-300">Memuat project...</div>;
  if (error) return <div className="text-center text-red-400">Gagal memuat project. <button className="underline" onClick={() => { setData(null); setLoading(true); setError(null); fetch('/api/projects').then(r=>r.json()).then(j=>setData(j)).catch(()=>setError('Retry failed')).finally(()=>setLoading(false)); }}>Coba lagi</button></div>;
  if (!data || data.length === 0) return <div className="text-center text-gray-300">Belum ada project.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map((project) => (
        <Link key={project.id} href={`/informasi/project/${project.id}`} className="group">
          <div className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer h-96 bg-white/10 backdrop-blur-lg border border-white/10">
            {project.image && project.image.startsWith('/uploads/') ? (
              <>
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover z-10 rounded-lg"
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
                <div className="absolute inset-0 group-hover:bg-black/20 transition-all duration-300 z-20 rounded-lg"></div>
                {/* hidden default; shown when image fails */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 hidden project-fallback z-30 rounded-lg">
                  <img
                    src="/uploads/placeholder.png"
                    alt="Placeholder"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-white text-2xl font-bold mb-2">{project.title}</div>
                      <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm inline-block">{project.type}</div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 rounded-lg">
                <img
                  src="/uploads/placeholder.png"
                  alt="Placeholder"
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-white text-2xl font-bold mb-2">{project.title}</div>
                    <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm inline-block">{project.type}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-orange-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center p-4 z-20 rounded-b-lg">
              <div className="text-center">
                <p className="text-white text-sm leading-relaxed max-w-prose mb-2">{truncateText(project.description, 15)}</p>
                <div className="text-orange-200 font-medium text-sm">
                  Lihat Detail →
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
