'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminPraktikum() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
  }, [router]);

  return (
    <div className="min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Praktikum Modules</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/admin/praktikum/sistem-tertanam" className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors">
          <h2 className="text-xl font-semibold mb-2">Sistem Tertanam</h2>
          <p className="text-gray-300">Sistem Tertanam</p>
        </Link>
        <Link href="/admin/praktikum/par" className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors">
          <h2 className="text-xl font-semibold mb-2">PAR</h2>
          <p className="text-gray-300">Pengantar Analisis Rangkaian</p>
        </Link>
        <Link href="/admin/praktikum/rangkaian-listrik" className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors">
          <h2 className="text-xl font-semibold mb-2">Rangkaian Listrik</h2>
          <p className="text-gray-300">Rangkain Listrik</p>
        </Link>
      </div>
    </div>
  );
}
