'use client'; // Wajib untuk Client Component agar particles bisa berjalan

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [aboutDropdownVisible, setAboutDropdownVisible] = useState(false);
  const [informasiDropdownVisible, setInformasiDropdownVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Background breath animation */}
      <div
        className={`absolute inset-0 pointer-events-none transition-all duration-500 ease-in-out animate-breath-left-right ${
          scrolled && !mobileMenuOpen
            ? 'bg-white bg-opacity-20 backdrop-blur-lg shadow-lg'
            : scrolled && mobileMenuOpen
            ? 'bg-black/80 shadow-lg'
            : 'bg-white bg-opacity-10'
        }`}
        style={{ zIndex: 1 }}
      />

      {/* Konten header */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 relative z-10">
          <div className="flex items-center space-x-3 flex-shrink-0 mr-auto">
            {/* Logo */}
            <img src="/reslabtrans.png" alt="ResLab Logo" className="h-10 w-10" />
            <div>
              <div className="text-xl font-bold text-white leading-tight">RESLAB</div>
              <div className="text-sm font-light text-gray-200">Robotics and Embedded System Laboratory</div>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8 ml-auto text-sm items-center">
            <Link href="/" className="text-gray-200 hover:text-white transition-colors duration-200">
              Home
            </Link>
            <div className="relative" onMouseEnter={() => setAboutDropdownVisible(true)} onMouseLeave={() => setAboutDropdownVisible(false)}>
              <span className="text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">About</span>
              <div className={`absolute top-full left-0 mt-2 bg-white/10 backdrop-blur border border-white/10 rounded-xl shadow-lg p-2 min-w-max z-50 transition-all duration-200 ${aboutDropdownVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}>
                <Link href="/about" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded">Visi Misi</Link>
                <Link href="/struktur-organisasi" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded">Struktur Organisasi</Link>
              </div>
            </div>
            <Link href="/praktikum" className="text-gray-200 hover:text-white transition-colors duration-200">
              Praktikum
            </Link>
            <div className="relative" onMouseEnter={() => setInformasiDropdownVisible(true)} onMouseLeave={() => setInformasiDropdownVisible(false)}>
              <span className="text-gray-200 hover:text-white transition-colors duration-200 cursor-pointer">Informasi</span>
              <div className={`absolute top-full left-0 mt-2 bg-white/10 backdrop-blur border border-white/10 rounded-xl shadow-lg p-2 min-w-max z-50 transition-all duration-200 ${informasiDropdownVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}>
                <Link href="/informasi/berita" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded">Berita</Link>
                <Link href="/informasi/project" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded">Project</Link>
                <Link href="/informasi/sop" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded">SOP Labor & SOP Peminjaman</Link>
              </div>
            </div>
            <Link href="/peminjaman" className="text-gray-200 hover:text-white transition-colors duration-200">
              Peminjaman
            </Link>
          </nav>

          <div className="hidden md:flex items-center ml-4">
            {user ? (
              <button
                onClick={logout}
                className="relative overflow-hidden border border-gray-600 rounded font-semibold py-2 px-4 transition-colors duration-500 text-white bg-transparent"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/auth/login"
                className="relative overflow-hidden border border-gray-600 rounded font-semibold py-2 px-4 transition-colors duration-500 text-white bg-transparent liquid-fill"
              >
                <span className="relative z-10">Login</span>
                <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out liquid-fill-bg -z-10"></span>
              </Link>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 rounded p-1 transition-colors duration-200"
              aria-label="Open navigation menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/80 border-t border-white/10 mt-4 py-4">
            <nav className="flex flex-col space-y-4 px-4">
              <Link href="/" className="text-gray-200 hover:text-white transition-colors duration-200 py-2" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <div className="space-y-2">
                <span className="text-gray-200 font-medium block py-2">About</span>
                <Link href="/about" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded ml-4" onClick={() => setMobileMenuOpen(false)}>Visi Misi</Link>
                <Link href="/struktur-organisasi" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded ml-4" onClick={() => setMobileMenuOpen(false)}>Struktur Organisasi</Link>
              </div>
              <Link href="/praktikum" className="text-gray-200 hover:text-white transition-colors duration-200 py-2" onClick={() => setMobileMenuOpen(false)}>
                Praktikum
              </Link>
              <div className="space-y-2">
                <span className="text-gray-200 font-medium block py-2">Informasi</span>
                <Link href="/informasi/berita" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded ml-4" onClick={() => setMobileMenuOpen(false)}>Berita</Link>
                <Link href="/informasi/project" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded ml-4" onClick={() => setMobileMenuOpen(false)}>Project</Link>
                <Link href="/informasi/sop" className="block py-2 px-4 text-gray-200 hover:bg-orange-500/20 rounded ml-4" onClick={() => setMobileMenuOpen(false)}>SOP Labor & SOP Peminjaman</Link>
              </div>
              <Link href="/peminjaman" className="text-gray-200 hover:text-white transition-colors duration-200 py-2" onClick={() => setMobileMenuOpen(false)}>
                Peminjaman
              </Link>
              <div className="pt-4 border-t border-white/10">
                {user ? (
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="w-full text-left relative overflow-hidden border border-gray-600 rounded font-semibold py-2 px-4 transition-colors duration-500 text-white bg-transparent"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    href="/auth/login"
                    className="block w-full text-center relative overflow-hidden border border-gray-600 rounded font-semibold py-2 px-4 transition-colors duration-500 text-white bg-transparent liquid-fill"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="relative z-10">Login</span>
                    <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out liquid-fill-bg -z-10"></span>
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
