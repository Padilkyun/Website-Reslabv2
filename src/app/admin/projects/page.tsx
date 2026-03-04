'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Project {
  id: number;
  title: string;
  image?: string;
  date: string;
  description: string;
  type: string;
}

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState({ title: '', date: '', description: '', type: '', image: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchProjects(token);
  }, [router]);

  const fetchProjects = async (token: string) => {
    const res = await fetch('/api/admin/projects', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setProjects(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `/api/admin/projects/${editingId}` : '/api/admin/projects';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      fetchProjects(token);
      setForm({ title: '', date: '', description: '', type: '', image: '' });
      setEditingId(null);
    }
  };

  const handleEdit = (project: Project) => {
    setForm({
      title: project.title,
      date: project.date.split('T')[0],
      description: project.description,
      type: project.type,
      image: project.image || ''
    });
    setEditingId(project.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      fetchProjects(token);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Manage Projects</h1>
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
          <input
            type="text"
            placeholder="Type"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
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
            className="p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
          />
        </div>
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full p-3 mt-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
          rows={4}
          required
        />
        <button type="submit" className="mt-4 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
          {editingId ? 'Update' : 'Add'} Project
        </button>
      </form>
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="text-gray-400">{new Date(project.date).toLocaleDateString()} - {project.type}</p>
            <p className="mt-2">{project.description}</p>
            <div className="mt-4 flex space-x-2">
              <button onClick={() => handleEdit(project)} className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">Edit</button>
              <button onClick={() => handleDelete(project.id)} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
