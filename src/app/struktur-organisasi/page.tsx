'use client';

import Footer from '@/components/Footer';

export default function StrukturOrganisasi() {
  return (
    <>
      <main className="min-h-screen bg-black py-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-xl mb-4 text-center max-w-max mx-auto">
            Struktur Organisasi
          </div>
          
          {/* Separator */}
          <div className="w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full my-8"></div>
          
          {/* Centered Image */}
          <div className="flex justify-center">
            <img 
              src="/struktur.png" 
              alt="Struktur Organisasi ResLab" 
              className="w-full max-w-4xl rounded-xl shadow-lg" 
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
