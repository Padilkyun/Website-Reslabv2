'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import Footer from '@/components/Footer';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        await login(data.token, data.user);
        setMessage('Login berhasil!');
        setShowNotification(true);
        setTimeout(() => {
          setShowNotification(false);
          router.push('/');
        }, 2000); // Show notification for 2 seconds then redirect
      } else {
        setMessage(data.error || 'Login gagal.');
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
          <div className="backdrop-blur-lg border border-white/10 rounded-xl p-8">
            <h1 className="text-2xl font-bold text-white text-center mb-6">Login</h1>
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
                {loading ? 'Login...' : 'Login'}
              </button>
            </form>
            {message && <p className="text-center mt-4 text-gray-200">{message}</p>}
            <p className="text-center mt-4 text-gray-200">
              Belum punya akun? <Link href="/auth/signup" className="text-orange-500 hover:underline">Sign Up</Link>
            </p>
          </div>
        </div>
      </main>

      {/* Glassmorphism Notification */}
      {showNotification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 max-w-sm w-full mx-4 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-white mb-2">Login Berhasil!</h3>
            <p className="text-gray-200">Selamat datang kembali!</p>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
