'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  return (
    <div className="bg-transparent">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-orange-500/20 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          <h3 className="text-xl font-semibold mb-2">Berita</h3>
          <p>Manage news articles</p>
          <Link href="/admin/berita" className="text-orange-500 hover:underline hover:text-orange-400 transition-colors duration-200">Go to Berita</Link>
        </div>
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-orange-500/20 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          <h3 className="text-xl font-semibold mb-2">Projects</h3>
          <p>Manage projects</p>
          <Link href="/admin/projects" className="text-orange-500 hover:underline hover:text-orange-400 transition-colors duration-200">Go to Projects</Link>
        </div>
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-orange-500/20 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          <h3 className="text-xl font-semibold mb-2">Praktikum Modules</h3>
          <p>Manage praktikum modules</p>
          <Link href="/admin/praktikum" className="text-orange-500 hover:underline hover:text-orange-400 transition-colors duration-200">Go to Praktikum</Link>
        </div>
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-orange-500/20 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          <h3 className="text-xl font-semibold mb-2">Barang</h3>
          <p>Manage items</p>
          <Link href="/admin/barang" className="text-orange-500 hover:underline hover:text-orange-400 transition-colors duration-200">Go to Barang</Link>
        </div>
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:bg-orange-500/20 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          <h3 className="text-xl font-semibold mb-2">Peminjaman</h3>
          <p>Manage borrowings</p>
          <Link href="/admin/peminjaman" className="text-orange-500 hover:underline hover:text-orange-400 transition-colors duration-200">Go to Peminjaman</Link>
        </div>
      </div>
    </div>
  );
}
