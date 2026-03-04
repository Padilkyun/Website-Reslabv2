'use client';

import TechCarousel from '@/components/TechCarousel';
import ModelViewer from '@/components/ModelViewer';
import CountUp from '@/components/CountUp';
import Footer from '@/components/Footer';
import BeritaList from '@/components/BeritaList';
import ProjectList from '@/components/ProjectList';
import { useState, useEffect } from 'react';

export default function Home() {
  const [sensorData, setSensorData] = useState({
    temperature: '-',
    humidity: '-',
    visitors: '-'
  });

  useEffect(() => {
    const fetchSensorData = async () => {
      try {
        const res = await fetch('/api/sensor');
        if (res.ok) {
          const data = await res.json();
          setSensorData({
            temperature: data.temperature !== undefined ? `${data.temperature}°C` : '-',
            humidity: data.humidity !== undefined ? `${data.humidity}%` : '-',
            visitors: data.visitors !== undefined ? data.visitors.toString() : '-'
          });
        }
      } catch (error) {
        console.error('Error fetching sensor data:', error);
        // Keep default "-" values
      }
    };

    fetchSensorData();
    // Update sensor data every 30 seconds
    const interval = setInterval(fetchSensorData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center"
      style={{
        backgroundImage: "url('/back.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full bg-cover bg-center flex flex-col gap-12 items-center relative">
        <div
          className="w-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/Desktop11.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <main className="flex flex-col items-center text-white w-full relative z-10" style={{ backgroundImage: "url('/Desktop11.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", minHeight: "100vh" }}>
            <h1 className="text-7xl sm:text-7xl font-bold uppercase tracking-tight leading-tight text-center">
              RESLAB
            </h1>
            <h1 className="text-yellow-300 text-xl sm:text-xl md:text-xl lg:text-xl font-regular tracking-tight leading-tight text-center mb-8 sm:mb-12 md:mb-16 lg:mb-18">
              Robotics and Embedded System Laboratory
            </h1>


            <div className="hidden lg:flex flex-row w-full max-w-6xl gap-8 px-20">

              <div className="relative max-w-xs mx-0 rounded-xl overflow-hidden shadow-lg group">
                <div
                  className="bg-cover bg-center h-64 w-55 flex items-center justify-center relative"
                  style={{
                    backgroundImage: "url('/anggota.jpg')",
                  }}
                >
                  <div className="absolute inset-0 bg-white/10 backdrop-filter backdrop-blur-sm"></div>
                  <img
                    src="/reslabtrans.png"
                    alt="ResLab Logo"
                    className="w-20 h-20 z-10 relative"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a
                      href="https://www.youtube.com/watch?v=axBN-QmYBqY&t=1s"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-yellow-400 text-black rounded-full font-semibold hover:bg-yellow-500 transition-colors text-sm"
                    >
                      Watch Video
                    </a>
                  </div>
                </div>
                <div className="absolute inset-0 bg-cover bg-center group-hover:filter group-hover:blur-sm transition-all duration-300" style={{ backgroundImage: "url('/anggota.jpg')" }}></div>
                <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-filter backdrop-blur-sm rounded-b-xl px-3 py-2 text-center">
                  <a
                    href="https://www.youtube.com/watch?v=axBN-QmYBqY&t=62s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm font-semibold hover:text-yellow-400 transition-colors block"
                  >
                    Video Profile
                  </a>
                </div>
              </div>

              {/* Spacer */}
              <div className="flex-grow"></div>

              {/* Right: existing right content without orang.png image */}
              <div className="flex flex-col gap-6 max-w-lg mx-0">
                {/* right stacked metrics */}
                <div className="bg-white/10 text-white rounded-xl px-6 py-4 shadow-xl text-right">
                  <div className="text-4xl font-extrabold"><CountUp end={20} suffix=" +" /></div>
                  <div className="text-xs opacity-80">Pengabdian Masyarakat</div>
                </div>
                <div className="bg-white/10 text-white rounded-xl px-6 py-4 shadow-xl text-right">
                  <div className="text-4xl font-extrabold"><CountUp end={32} /></div>
                  <div className="text-xs opacity-80">Project and Research</div>
                </div>
                <div className="bg-white/10 text-white rounded-xl px-6 py-4 shadow-xl text-right">
                  <div className="text-4xl font-extrabold"><CountUp end={3} /></div>
                  <div className="text-xs opacity-80">Praktikum</div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Our Expertise Section */}
      <section className="text-center text-white mb-2">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Expertise</h2>
      </section>

      <TechCarousel />

      {/* New Cards Section */}
      <section className="w-full max-w-7xl flex flex-col sm:flex-row justify-between mt-10 mb-20 px-4 sm:px-0 gap-4 sm:gap-0">
        {[
          { label: 'Temperature', value: sensorData.temperature, bgColor: 'bg-orange-600' },
          { label: 'Humidity', value: sensorData.humidity, bgColor: 'bg-sky-600' },
          { label: 'Visitors', value: sensorData.visitors, bgColor: 'bg-blue-600' },
        ].map(({ label, value, bgColor }, index) => (
          <div
            key={index}
            className="glassmorphism-card relative flex flex-col items-center cursor-default flex-1 mx-1 sm:mx-2"
          >
            <img
              src={
                index === 0
                  ? '/thermometer.png'
                  : index === 1
                  ? '/humidity.png'
                  : '/visitor.png'
              }
              alt={`${label} icon`}
              className="absolute top-2 sm:top-3 left-2 sm:left-3 w-12 h-12 sm:w-15 sm:h-15"
            />
            <div
              className={`${bgColor} rounded-full w-32 h-24 sm:w-40 sm:h-28 md:w-45 md:h-34 flex items-center justify-center liquid-wave`}
              style={{
                boxShadow: `0 4px 15px ${bgColor.replace('bg-', '')}80`,
              }}
            >
              <span className="text-white font-bold text-xl sm:text-2xl md:text-3xl relative z-10">{value}</span>
            </div>
            <span className="text-white mt-2 sm:mt-4 font-semibold text-base sm:text-lg">{label}</span>
          </div>
        ))}
      </section>

      {/* New Section: About Laboratorium ResLab */}
      <section className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between mt-20 mb-20 px-4 sm:px-8 text-white relative">
        <div className="lg:flex-1 pr-0 lg:pr-6 mb-8 lg:mb-0">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-center lg:text-left">Robotics and Embedded System Laboratory</h2>
          <p className="text-base sm:text-lg lg:text-xl font-light max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
            Laboratorium ResLab adalah fasilitas penelitian dan pengembangan teknologi yang berfokus pada inovasi dan solusi praktis di bidang elektronika, pemrograman, dan sistem tertanam. Kami menyediakan lingkungan yang mendukung kolaborasi dan eksperimen untuk menghasilkan produk dan pengetahuan yang bermanfaat bagi masyarakat.
          </p>
        </div>
        <div className="lg:flex-none relative w-full lg:w-auto">
          <img
            src="/arduinoo.png"
            alt="Arduino Coding"
            className="w-full h-auto rounded-lg shadow-lg object-cover max-w-[500px] lg:max-w-[600px] mx-auto"
          />
        </div>
      </section>

      {/* News Section */}
      <section className="w-full max-w-6xl mx-auto mt-2 mb-20 px-4 sm:px-0">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 text-white text-center">Berita</h2>
        <div>
          <BeritaList />
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section className="w-full bg-neutral-900 py-12 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-6 sm:gap-8">
          {/* Left: Vision */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="w-full max-w-[422px] inline-block p-0.5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl">
              <div className="bg-transparent rounded-none p-4 sm:p-5 flex flex-col justify-center items-center text-center h-48 sm:h-56 lg:h-64">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-3 sm:mb-4">Visi ResLab</h3>
                <p className="text-slate-300 max-w-md text-sm sm:text-base">Menjadi laboratorium terdepan dalam inovasi robotika dan sistem tertanam yang berkontribusi pada kemajuan teknologi dan masyarakat.</p>
              </div>
            </div>
          </div>
          {/* Right: Missions */}
          <div className="lg:w-1/2 flex flex-col gap-3 sm:gap-4">
            {/* Mission 1 */}
            <div className="w-full p-0.5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl">
              <div className="bg-neutral-900 rounded-xl p-4 sm:p-5">
                <h4 className="text-lg sm:text-xl font-bold text-slate-200 mb-2">Misi 1</h4>
                <p className="text-slate-300 text-sm sm:text-base">Melakukan penelitian dan pengembangan teknologi robotika dan sistem tertanam untuk solusi inovatif.</p>
              </div>
            </div>
            {/* Mission 2 */}
            <div className="w-full p-0.5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl">
              <div className="bg-neutral-900 rounded-xl p-4 sm:p-5">
                <h4 className="text-lg sm:text-xl font-bold text-slate-200 mb-2">Misi 2</h4>
                <p className="text-slate-300 text-sm sm:text-base">Menyediakan pendidikan dan pelatihan praktis di bidang elektronika dan pemrograman.</p>
              </div>
            </div>
            {/* Mission 3 */}
            <div className="w-full p-0.5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl">
              <div className="bg-neutral-900 rounded-xl p-4 sm:p-5">
                <h4 className="text-lg sm:text-xl font-bold text-slate-200 mb-2">Misi 3</h4>
                <p className="text-slate-300 text-sm sm:text-base">Berkolaborasi dengan industri dan masyarakat untuk proyek yang bermanfaat.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Terbaru Section */}
      <section className="w-full py-8 sm:py-10 lg:py-12 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-white text-center">Project</h2>
          <ProjectList />
        </div>
      </section>

      {/* Location & 3D Model Section */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">

          <div
            className="groups relative bg-slate-700/8 backdrop-blur border border-slate-500/18 rounded-xl p-4 sm:p-6 flex flex-col lg:flex-row gap-4 sm:gap-6 h-80 sm:h-96 overflow-hidden"
          >
            {/* Background Image with Zoom Effect */}
            <div className="absolute inset-0 overflow-hidden z-0">
              <img
                src="/banner.jpg"
                alt="Banner Background"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Left: Location Description */}
            <div className="flex-1 flex flex-col justify-center p-4 sm:p-6 text-white text-center lg:text-left relative z-10">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">Lokasi ResLab</h3>
              <p className="text-xs sm:text-sm leading-relaxed">ResLab terletak di 3FM6+VFC, Limau Manis, Kec. Pauh, Kota Padang, Sumatera Barat 25175. Fasilitas ini mendukung penelitian robotika dan sistem tertanam.</p>
            </div>

            {/* Right: 3D Model Viewer */}
            <div className="flex-1 relative z-10">
              <ModelViewer src="/reslab.glb" alt="ResLab 3D Model" />
            </div>
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
}
