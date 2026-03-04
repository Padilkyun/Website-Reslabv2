'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/Footer';

export default function Signup() {
  const [formData, setFormData] = useState({
    email: '',
    nama: '',
    nim: '',
    angkatan: '',
    umur: '',
    hobi: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        // Auto-login after signup
        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const loginData = await loginRes.json();
        if (loginRes.ok) {
          localStorage.setItem('token', loginData.token);
          setShowModal(true);
          setTimeout(() => {
            setShowModal(false);
            router.push('/');
          }, 2000);
        } else {
          setMessage(loginData.error || 'Login gagal setelah pendaftaran.');
        }
      } else {
        setMessage(data.error || 'Terjadi kesalahan.');
      }
    } catch (error) {
      setMessage('Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className="min-h-screen py-20 flex items-center justify-center" style={{ backgroundImage: "url('/sign.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-md w-full mx-4">
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-8">
            <h1 className="text-2xl font-bold text-white text-center mb-6">Sign Up</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-200 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-200 mb-1">Nama</label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-200 mb-1">NIM</label>
                <input
                  type="text"
                  name="nim"
                  value={formData.nim}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-200 mb-1">Angkatan</label>
                <input
                  type="text"
                  name="angkatan"
                  value={formData.angkatan}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-200 mb-1">Umur</label>
                <input
                  type="number"
                  name="umur"
                  value={formData.umur}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-200 mb-1">Hobi</label>
                <input
                  type="text"
                  name="hobi"
                  value={formData.hobi}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-200 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-400"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded font-semibold disabled:opacity-50"
              >
                {loading ? 'Mendaftar...' : 'Sign Up'}
              </button>
            </form>
            {message && <p className="text-center mt-4 text-gray-200">{message}</p>}
            <p className="text-center mt-4 text-gray-200">
              Sudah punya akun? <Link href="/auth/login" className="text-orange-500 hover:underline">Login</Link>
            </p>

            {/* Success Modal */}
            {showModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 text-center max-w-md mx-4">
                  <h3 className="text-xl font-bold text-white mb-4">Berhasil Login!</h3>
                  <p className="text-gray-300 mb-6">Anda akan diarahkan ke halaman utama.</p>
                  <div className="flex justify-center">
                    <div className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold animate-pulse">
                      OK
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
