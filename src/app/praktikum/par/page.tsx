'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';

interface SoftwareReq {
  id: number;
  name: string;
  link?: string | null;
  file?: string | null;
}

interface Module {
  id: number;
  title: string;
  deskripsi?: string | null;
  file?: string | null;
  formatLaporan?: string | null;
  praktikumType: string;
  softwareReqs: SoftwareReq[];
  registration?: {
    id: number;
    link: string;
  } | null;
}

export default function Par() {
  const [modules, setModules] = useState<Module[]>([]);
  const [software, setSoftware] = useState<SoftwareReq[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModules();
    fetchSoftware();
  }, []);

  const fetchModules = async () => {
    try {
      const res = await fetch('/api/admin/praktikum?type=par');
      if (res.ok) {
        const data = await res.json();
        setModules(data);
      }
    } catch (error) {
      console.error('Error fetching modules:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSoftware = async () => {
    try {
      const res = await fetch('/api/admin/software');
      if (res.ok) {
        const data = await res.json();
        setSoftware(data);
      }
    } catch (error) {
      console.error('Error fetching software:', error);
    }
  };

  // Get registration and format laporan from first module or default
  const registrationLink = modules.find(m => m.registration)?.registration?.link || 'https://forms.gle/default-registration'; // Default link if not found
  const formatLaporanLink = modules.find(m => m.formatLaporan)?.formatLaporan;

  return (
    <>
      <main className="min-h-screen py-20" style={{ backgroundImage: "url('/inih.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-xl mb-4 text-center max-w-max mx-auto">
            PAR (Pengantar Analisis Rangkaian)
          </div>

          {/* Separator */}
          <div className="w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full my-8"></div>

          {/* Description */}
          <div className="text-center mb-12">
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Praktikum Pengantar Analisis Rangkaian (PAR) adalah bagian penting dari kurikulum Teknik Komputer yang memberikan pemahaman praktis tentang konsep dasar analisis rangkaian listrik. 
            </p>
          </div>

          {/* Main Card with Registration */}
          <div className="glassmorphism-card p-8 rounded-xl mb-12">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Daftar Praktikum</h2>
              {registrationLink && (
                <a
                  href={registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors"
                >
                  Registrasi
                </a>
              )}
            </div>
          </div>

          {/* Two Cards: Software Requirements and Format Laporan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Software Requirements Card */}
            <div className="glassmorphism-card p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-4">Software Requirements</h3>
              {software.length > 0 ? (
                <div className="space-y-3">
                  {software.map((softwareItem) => (
                    <div key={softwareItem.id} className="flex justify-between items-center">
                      <span className="text-gray-300">{softwareItem.name}</span>
                      {(softwareItem.link || softwareItem.file) && (
                        <a
                          href={softwareItem.link || softwareItem.file || '#'}
                          download
                          className="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors text-sm"
                        >
                          Download
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">Belum ada software yang diperlukan.</p>
              )}
            </div>

            {/* Format Laporan Card */}
            <div className="glassmorphism-card p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-4">Format Laporan</h3>
              {formatLaporanLink ? (
                <a
                  href={formatLaporanLink}
                  download
                  className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors inline-flex items-center gap-2 w-full justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  Download Format
                </a>
              ) : (
                <p className="text-gray-400">Format laporan belum tersedia.</p>
              )}
            </div>
          </div>

          {/* Module List without Registration and Format Laporan */}
          <section className="mb-12">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">Daftar Modul</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {loading ? (
                <div className="text-center text-white py-8 col-span-full">Loading...</div>
              ) : modules.length === 0 ? (
                <div className="text-center text-white py-8 col-span-full">Belum ada modul praktikum.</div>
              ) : (
                modules.map((module) => (
                  <div key={module.id} className="relative rounded-xl overflow-hidden h-96 bg-cover bg-center" style={{backgroundImage: `url(/par.jpg)`}}>
                    <div className="absolute top-0 left-0 right-0 glassmorphism-card p-4">
                      <h3 className="text-2xl font-bold text-white">{module.title}</h3>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 glassmorphism-card p-4">
                      <div className="space-y-2">
                        {module.file && (
                          <a
                            href={module.file}
                            download
                            className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors inline-flex items-center justify-center gap-2 w-full"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                            </svg>
                            Download
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
