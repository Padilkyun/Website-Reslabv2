'use client';

import Footer from '@/components/Footer';

export default function About() {
  return (
    <>
      <main className="min-h-screen bg-black py-20 looping-bg">
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-xl mb-4 text-center max-w-max mx-auto">
            Visi, Misi, dan Tujuan
          </div>

          {/* Separator */}
          <div className="w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full my-8"></div>

          {/* Three Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Visi Card */}
            <div className="group about-glassmorphism-card p-6 rounded-xl">
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Visi</h3>
              <p className="text-slate-300 text-center">Menjadi laboratorium terdepan dalam inovasi robotika dan sistem tertanam yang berkontribusi pada kemajuan teknologi dan masyarakat.</p>
            </div>

            {/* Misi Card */}
            <div className="group about-glassmorphism-card p-6 rounded-xl">
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Misi</h3>
              <ul className="text-slate-300 space-y-2 list-disc list-inside">
                <li>Melakukan penelitian dan pengembangan teknologi robotika dan sistem tertanam untuk solusi inovatif.</li>
                <li>Menyediakan pendidikan dan pelatihan praktis di bidang elektronika dan pemrograman.</li>
                <li>Berkolaborasi dengan industri dan masyarakat untuk proyek yang bermanfaat.</li>
              </ul>
            </div>

            {/* Tujuan Card */}
            <div className="group about-glassmorphism-card p-6 rounded-xl">
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Tujuan</h3>
              <p className="text-slate-300 text-center">Tujuan utama ResLab adalah menjadi pusat unggulan dalam penelitian dan pengembangan robotika serta sistem tertanam, mendukung inovasi teknologi untuk masyarakat Indonesia.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
