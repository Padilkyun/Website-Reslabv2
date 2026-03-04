'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  return (
    <div className="min-h-screen bg-black text-white flex admin-bg">
      {/* Header with profile image - hidden in admin pages */}
      <header className="hidden">
        <div className="flex justify-end">
          <img
            src="/avatars/1.png"
            alt="Admin Profile"
            className="w-10 h-10 rounded-full border-2 border-orange-500 hover:border-orange-400 transition-colors duration-200"
          />
        </div>
      </header>

      {/* Sidebar with glass morphism - hidden on login page */}
      {!isLoginPage && (
        <aside className="w-64 bg-black/80 backdrop-blur-lg border-r border-white/10 p-4 fixed left-0 top-0 h-full">
          <nav className="space-y-2 mt-16">
            <Link href="/admin/dashboard" className="block py-2 px-4 rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Dashboard</Link>
            <div className="py-2">
              <div className="text-orange-400 font-semibold mb-2">Praktikum</div>
              <div className="ml-4 space-y-1">
                <Link href="/admin/praktikum/sistem-tertanam" className="block py-1 px-2 text-sm rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Sistem Tertanam</Link>
                <Link href="/admin/praktikum/par" className="block py-1 px-2 text-sm rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">PAR</Link>
                <Link href="/admin/praktikum/rangkaian-listrik" className="block py-1 px-2 text-sm rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Rangkaian Listrik</Link>
              </div>
            </div>
            <Link href="/admin/berita" className="block py-2 px-4 rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Berita</Link>
            <Link href="/admin/barang" className="block py-2 px-4 rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Barang</Link>
            <Link href="/admin/peminjaman" className="block py-2 px-4 rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Peminjaman</Link>
            <Link href="/admin/projects" className="block py-2 px-4 rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">Projects</Link>
            <button
              onClick={() => {
                localStorage.removeItem('adminToken');
                window.location.href = '/admin/login';
              }}
              className="block w-full text-left py-2 px-4 rounded-lg hover:bg-orange-500/20 hover:backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
            >
              Logout
            </button>
          </nav>
        </aside>
      )}
      <main className={`flex-1 p-8 ${!isLoginPage ? 'ml-64' : ''}`}>
        {children}
      </main>
    </div>
  );
}
