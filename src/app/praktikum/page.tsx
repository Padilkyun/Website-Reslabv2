'use client';

import Link from 'next/link';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';

interface PraktikumType {
  type: string;
  title: string;
  image: string;
  path: string;
}

const praktikumTypes: PraktikumType[] = [
  {
    type: 'sistem-tertanam',
    title: 'Sistem Tertanam',
    image: '/sister.jpg',
    path: '/praktikum/sistem-tertanam'
  },
  {
    type: 'rangkaian-listrik',
    title: 'Rangkaian Listrik',
    image: '/listrik.jpg',
    path: '/praktikum/rangkaian-listrik'
  },
  {
    type: 'par',
    title: 'PAR',
    image: '/par.jpg',
    path: '/praktikum/par'
  },
];

export default function Praktikum() {
  const [modules, setModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    try {
      const res = await fetch('/api/admin/praktikum');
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

  return (
    <>
      <main className="min-h-screen bg-black py-20 looping-bg">
        <div className="max-w-6xl mx-auto px-4">
          {/* Title */}
          <div className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-xl mb-4 text-center max-w-max mx-auto">
          Praktikum
          </div>

          {/* Separator */}
          <div className="w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full my-8"></div>

          {/* Three Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-15">
            {praktikumTypes.map((praktikum) => {
              // Find registration link for this praktikum type
              const registrationLink = modules.find(m => m.praktikumType === praktikum.type)?.registration?.link;

              return (
                <div key={praktikum.type} className="group relative rounded-xl overflow-hidden h-89 cursor-pointer">
                  <img
                    src={praktikum.image}
                    alt={praktikum.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 glassmorphism-card rounded-t-xl p-4 backdrop-blur-md">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-white drop-shadow-md">{praktikum.title}</h3>
                      <div className="flex gap-2">
                        <Link
                          href={praktikum.path}
                          className="bg-orange-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-orange-600 transition-all duration-200 shadow-lg"
                        >
                          VIEW
                        </Link>
                        {registrationLink && (
                          <a
                            href={registrationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-green-600 transition-all duration-200 shadow-lg"
                          >
                            DAFTAR PRAKTIKUM
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
