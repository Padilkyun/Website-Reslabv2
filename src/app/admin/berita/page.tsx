'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Berita {
  id: number;
  title: string;
  date: string;
  content: string;
  image?: string;
}

export default function AdminBerita() {
  const [berita, setBerita] = useState<Berita[]>([]);
  const [form, setForm] = useState({ title: '', date: '', content: '', image: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchBerita(token);
  }, [router]);

  const fetchBerita = async (token: string) => {
    const res = await fetch('/api/admin/berita', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setBerita(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/api/admin/berita/${editingId}` : '/api/admin/berita';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      fetchBerita(token);
      setForm({ title: '', date: '', content: '', image: '' });
      setEditingId(null);
    }
  };

  const handleEdit = (item: Berita) => {
    setForm({ title: item.title, date: item.date.split('T')[0], content: item.content, image: item.image || '' });
    setEditingId(item.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const res = await fetch(`/api/admin/berita/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      fetchBerita(token);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Manage Berita</h1>
      <form onSubmit={handleSubmit} className="mb-8 bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
            required
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="p-3 bg-white/10 border border-white/20 rounded-lg text-white"
            required
          />
        </div>
        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="w-full p-3 mt-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
          rows={4}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const data = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = reject;
              reader.readAsDataURL(file);
            });
            setForm({ ...form, image: data });
          }}
          className="w-full p-3 mt-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
        />
        <button type="submit" className="mt-4 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          {editingId ? 'Update' : 'Add'} Berita
        </button>
      </form>
      <div className="space-y-4">
        {berita.map((item) => (
          <div key={item.id} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-gray-400">{new Date(item.date).toLocaleDateString()}</p>
            <p className="mt-2">{item.content}</p>
            <div className="mt-4 flex space-x-2">
              <button onClick={() => handleEdit(item)} className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">Edit</button>
              <button onClick={() => handleDelete(item.id)} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
